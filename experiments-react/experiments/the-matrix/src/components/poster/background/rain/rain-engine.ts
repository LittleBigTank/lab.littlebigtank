
import RainColumn from "./rain-column";
import { RAIN_CONFIG } from "./rain.config";

import MaskFormation from "./mask/mask-formation";
import { createShape } from "./mask/mask-shape";
import catSvg from "../../../../assets/cat.svg";

export default class RainEngine {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;

  private maskFormation: MaskFormation | null = null;

  private displayWidth = 0;
  private displayHeight = 0;
  private pixelRatio = 1;
  private fontSize = RAIN_CONFIG.fontSize.min;

  private columns: RainColumn[] = [];

  private frameId: number | null = null;
  private lastTime = 0;
  private resizeVersion = 0;

  private maskWidth = 0;
  private maskY = 0;


  private formationImage: HTMLImageElement | null = null; // TODO: temp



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

    this.displayWidth = width;
    this.displayHeight = height;
    this.pixelRatio = Math.min(dpr, 2);
    this.canvas.width = Math.round(width * this.pixelRatio);
    this.canvas.height = Math.round(height * this.pixelRatio);
    this.ctx.setTransform(this.pixelRatio, 0, 0, this.pixelRatio, 0, 0);
    this.fontSize = Math.max(
      RAIN_CONFIG.fontSize.min,
      Math.min(
        RAIN_CONFIG.fontSize.max,
        width / RAIN_CONFIG.fontSize.widthDivisor
      )
    );

    this.maskWidth = this.getMaskWidth();
    //this.maskHeight = this.maskWidth * (463 / 570);
    this.maskY = this.getMaskY();
    this.createRainColumns(width, height);  // TODO: temp remove

    this.ctx.font = `${this.fontSize}px monospace`;
    this.ctx.textBaseline = "top";
    this.ctx.fillStyle = RAIN_CONFIG.colours.background;
    this.ctx.fillRect(0, 0, width, height);

    // rebuild mask
    this.maskFormation = null;
    this.formationImage = null; // TODO: temp
    void this.createFormation();
  }

  private getMaskWidth (): number {
    //this.displayWidth < 600 ? this.displayWidth * 0.6 : this.displayWidth * 0.25;
    let space = this.displayHeight < this.displayWidth ? this.displayHeight : this.displayWidth;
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

  private createRainColumns(
    width: number,
    height: number
  ): void {
    this.columns = [];

    const centerX = width / 2;
    const fadeWidth = this.maskWidth * 0.1; //0.25
    const extraDensity = 1; // density multiplier

    const addColumn = (x: number) => {
      const depth = 0.6 + Math.random() * 0.6;
      const offset = (Math.random() - 0.5) * this.fontSize * 0.6;
      const opacity = 0.5 + ((depth - 0.8) / 0.4) * 0.5;
      const speedMultiplier = depth * 2;

      const xPos = Math.max(0, Math.min(width, x + offset));
      const fontSize = Math.floor(this.fontSize * depth);

      this.columns.push(
        new RainColumn(
          xPos,
          height,
          fontSize,
          {
            speedMultiplier,
            opacity
          }
        )
      );
    }

    // add columns
    for (let x = 0; x < width; x += this.fontSize * 2) {
      addColumn(x);
    }

    // additional central density with smooth falloff
    const startX = centerX - this.maskWidth / 2 - fadeWidth;
    const endX = centerX + this.maskWidth / 2 + fadeWidth;
    const extraSpacing = this.fontSize / extraDensity;

    for (let x = startX; x < endX; x += extraSpacing) {
      const distance = Math.abs(x - centerX);
      const innerEdge = this.maskWidth / 2;

      let density = 1;

      if (distance > innerEdge) {
        const fade = 1 - (distance - innerEdge) / fadeWidth;
        density = Math.max(0, Math.min(1, fade));
      }

      if (Math.random() > density) continue;

      addColumn(x);
    }
  }

  private async createFormation(): Promise<void> {
    const version = ++this.resizeVersion;

    try {
      const mask = await createShape(
        catSvg,
        this.displayWidth * 0.5,
        this.displayHeight * this.maskY,
        this.maskWidth
      );

      // ignore old results if the canvas has resized.
      if (version !== this.resizeVersion) return;

      this.maskFormation = new MaskFormation(mask);

      // TODO: temp
      const image = new Image();

      image.onload = () => {
        if (version !== this.resizeVersion) return;

        this.formationImage = image;
      };

      image.src = catSvg;
      // TODO: temp end
    } catch (error) {
      console.error("Unable to create shape mask:", error);
    }
  }

  private updateShapeMembership(): void {
    if (!this.maskFormation) return;

    this.columns.forEach(column => {
      column.characters.forEach(character => {
        // centre of the glyph
        const characterX = character.x + character.fontSize / 2;
        const characterY = character.y + character.fontSize / 2;

        character.isInsideShape =
          this.maskFormation!.isInsideMask(
            characterX,
            characterY
          );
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


    // TODO: temp - draw SVG
    if (this.formationImage) {
      const width = this.maskWidth;

      const height =
        width *
        (this.formationImage.naturalHeight / this.formationImage.naturalWidth);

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
    // TODO: temp end - draw SVG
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
  }
}