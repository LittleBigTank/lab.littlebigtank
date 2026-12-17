import RainColumn from "./rain-column";
import { RAIN_CONFIG } from "./rain.config";

// mask
import MaskFormation from "./mask/mask-formation";
import { createShape } from "./mask/mask-shape";
import catSvg from "../../../../assets/cat.svg";

export default class RainEngine {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;

  private displayWidth = 0;
  private displayHeight = 0;
  private pixelRatio = 1;
  private fontSize = RAIN_CONFIG.fontSize;

  private columns: RainColumn[] = [];

  private frameId: number | null = null;
  private lastTime = 0;
  private resizeVersion = 0;

  // mask
  private maskFormation: MaskFormation | null = null;
  private maskWidth = 0;
  private maskY = 0;

  // draw cat
  private formationImage: HTMLImageElement | null = null;
  private drawCat = false;

  constructor(canvas: HTMLCanvasElement) {
    const ctx = canvas.getContext("2d");
    if (!ctx)
      throw new Error("Unable to initialise Canvas 2D context");

    this.canvas = canvas;
    this.ctx = ctx;
  }

  resize(
    width: number,
    height: number,
    dpr = 1
  ): void {
    if (width <= 0 || height <= 0) return;

    const nextPixelRatio = Math.min(dpr, 2);
    const geometryChanged = width !== this.displayWidth || height !== this.displayHeight;
    const resolutionChanged = nextPixelRatio !== this.pixelRatio;

    if (!geometryChanged && !resolutionChanged) return;

    this.displayWidth = width;
    this.displayHeight = height;
    this.pixelRatio = nextPixelRatio;

    // canvas resolution
    this.canvas.width = Math.round(width * this.pixelRatio);
    this.canvas.height = Math.round(height * this.pixelRatio);
    this.ctx.setTransform(this.pixelRatio, 0, 0, this.pixelRatio, 0, 0);

    this.ctx.font = `${this.fontSize}px monospace`;
    this.ctx.textBaseline = "top";

    // reset background
    this.ctx.fillStyle = RAIN_CONFIG.colours.background;
    this.ctx.fillRect(0, 0, width, height);

    if (!geometryChanged) return;

    // recalculate and rebuild mask
    this.maskWidth = this.getMaskWidth();
    this.maskY = this.getMaskY();
    this.rebuildMask();

    // adapt existing columns
    this.reconcileRainColumns(width, height);
  }

  private getMaskWidth(): number {
    let space = Math.min(this.displayHeight, this.displayWidth);
    if (space > 800)
      space = 800;

    return space * 0.6;
  }

  private getMaskY(): number {
    const minY = 0.36;
    const maxY = 0.42;
    const minHeight = 460;
    const maxHeight = 1200;

    const progress = Math.min(
      1,
      Math.max(0, (this.displayHeight - minHeight) / (maxHeight - minHeight))
    );

    return minY + (maxY - minY) * progress;
  }

  private getColumnPositions(width: number): number[] {
    const positions: number[] = [];

    const centerX = width / 2;
    const innerWidth = this.maskWidth * 1.1;
    const innerHalfWidth = innerWidth / 2;
    const maxDistance = this.maskWidth * 2;
    const maxSpacing = this.fontSize * 3;

    let x = -this.fontSize;
    while (x < width) {
      const distance = Math.abs(x - centerX);
      let spacing = this.fontSize;

      if (distance > innerHalfWidth) {
        const range = Math.max(1, maxDistance - innerHalfWidth);
        const t = Math.min((distance - innerHalfWidth) / range, 1);
        const eased = t * t * (3 - 2 * t);

        spacing = this.fontSize + eased * (maxSpacing - this.fontSize);
      }

      // keep original horizontal offset
      const xPos = Math.max(0, Math.min(width, x + this.fontSize));
      positions.push(xPos);

      x += spacing;
    }

    return positions;
  }

  private createRainColumn(
    x: number,
    height: number
  ): RainColumn {
    const depth = 0.6 + Math.random() * 0.6;
    const opacity = 0.5 + ((depth - 0.8) / 0.4) * 0.5;
    const speedMultiplier = depth * 2;

    return new RainColumn(
      x,
      height,
      this.fontSize,
      {
        speedMultiplier,
        opacity
      }
    );
  }

  private reconcileRainColumns(
    width: number,
    height: number
  ): void {
    const desiredPositions = this.getColumnPositions(width);
    const existingColumns = [...this.columns].sort(
      (a, b) => a.x - b.x
    );

    const nextColumns: RainColumn[] = new Array(desiredPositions.length);
    const matchedCount = Math.min(existingColumns.length, desiredPositions.length);

    // Distribute existing columns across the new layout.
    // This preserves as much existing animation state as possible.
    for (let i = 0; i < matchedCount; i++) {
      const oldIndex = Math.round(i * (existingColumns.length - 1) / Math.max(1, matchedCount - 1));
      const newIndex = Math.round(i * (desiredPositions.length - 1) / Math.max(1, matchedCount - 1));

      const column = existingColumns[oldIndex];
      column.setX(desiredPositions[newIndex]);
      column.resize(height);

      nextColumns[newIndex] = column;
    }

    // create missing columns
    for (let i = 0; i < desiredPositions.length; i++) {
      if (!nextColumns[i])
        nextColumns[i] = this.createRainColumn(desiredPositions[i], height);
    }

    this.columns = nextColumns;
  }

  private rebuildMask(): void {
    this.maskFormation = null;
    this.formationImage = null;
    void this.createFormation();
  }

  private async createFormation(): Promise<void> {
    const version = ++this.resizeVersion;

    // capture dimensions
    const width = this.displayWidth;
    const height = this.displayHeight;
    const maskWidth = this.maskWidth;
    const maskY = this.maskY;

    try {
      const mask = await createShape(
        catSvg,
        width * 0.5,
        height * maskY,
        maskWidth
      );

      // ignore old results if the canvas has resized
      if (version !== this.resizeVersion) return;

      this.maskFormation = new MaskFormation(mask);

      if (this.drawCat) {
        const image = new Image();
        image.onload = () => {
          if (version !== this.resizeVersion) return;
          this.formationImage = image;
        };
        image.src = catSvg;
      }
    } catch (error) {
      console.error("Unable to create shape mask:", error);
    }
  }

  private updateShapeMembership(): void {
    const formation = this.maskFormation;
    if (!formation) return;

    this.columns.forEach(column => {
      column.characters.forEach(character => {
        const characterX = character.x + character.fontSize / 2;
        const characterY = character.y + character.fontSize / 2;
        character.isInsideShape = formation.isInsideMask(characterX, characterY);
      });
    });
  }

  private update(
    delta: number
  ): void {
    this.updateShapeMembership();

    this.columns.forEach(column => {
      column.update(delta);
    });
  }

  private draw(): void {
    const ctx = this.ctx;

    // fade previous frame
    ctx.fillStyle = `rgba(0, 0, 0, ${RAIN_CONFIG.fadeOpacity})`;
    ctx.fillRect(0, 0, this.displayWidth, this.displayHeight);

    // rain
    this.columns.forEach(column => {
      column.draw(ctx);
    });

    // draw cat
    if (this.drawCat && this.formationImage) {
      const width = this.maskWidth;
      const height = width * (this.formationImage.naturalHeight / this.formationImage.naturalWidth);

      ctx.save();

      ctx.globalAlpha = 0.4;
      ctx.filter = "brightness(0) saturate(100%) invert(50%) sepia(100%) saturate(1000%)";
      ctx.drawImage(
        this.formationImage,
        (this.displayWidth - width) * 0.5,
        (this.displayHeight * this.maskY) - (height * 0.5),
        width,
        height
      );

      ctx.restore();
    }
  }

  private animate = (
    timestamp: number
  ): void => {
    if (!this.lastTime)
      this.lastTime = timestamp;

    const delta = Math.min((timestamp - this.lastTime) / 1000, 0.05);
    this.lastTime = timestamp;
    this.update(delta);
    this.draw();

    this.frameId = requestAnimationFrame(this.animate);
  };

  start(): void {
    if (this.frameId !== null) return;

    this.lastTime = 0;
    this.frameId = requestAnimationFrame(this.animate);
  }

  stop(): void {
    if (this.frameId === null) return;

    cancelAnimationFrame(this.frameId);
    this.frameId = null;
    this.resizeVersion++;
  }
}