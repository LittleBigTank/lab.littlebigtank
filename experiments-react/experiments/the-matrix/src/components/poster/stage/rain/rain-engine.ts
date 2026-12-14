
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

    this.createRainColumns(width, height);

    this.ctx.font = `${this.fontSize}px monospace`;
    this.ctx.textBaseline = "top";
    this.ctx.fillStyle = RAIN_CONFIG.colours.background;
    this.ctx.fillRect(0, 0, width, height);

    // rebuild mask
    this.maskFormation = null;
    void this.createFormation();
  }

  private createRainColumns(
    width: number,
    height: number
  ): void {
    this.columns = [];

    const addColumn = (
      x: number,
      fontSize: number,
      speedMultiplier: number,
      lengthMultiplier: number,
      opacity: number
    ) => {
      this.columns.push(
        new RainColumn(
          x,
          height,
          fontSize,
          {
            speedMultiplier,
            lengthMultiplier,
            opacity
          }
        )
      );
    };

    // main
    /*for (
      let x = 0;
      x < width;
      x += this.fontSize
    ) {
      const offset = (Math.random() - 0.5) * this.fontSize * 0.25;
      addColumn(Math.max(0, Math.min(width, x + offset)), this.fontSize, 1, 1, 1);
    }*/

    for (let x = 0; x < width; x += this.fontSize) {
      const depth = 0.6 + Math.random() * 0.6; // 0.8 - 1.2
      const offset = (Math.random() - 0.5) * this.fontSize * 0.6;
      const opacity = 0.5 + ((depth - 0.8) / 0.4) * 0.5; // opacity depth
      const speedMultiplier = depth * 2; // speed depth

      addColumn(
        Math.max(0, Math.min(width, x + offset)),
        this.fontSize * depth,
        speedMultiplier,
        1,
        opacity
      );
    }
  }

  private async createFormation(): Promise<void> {
    const version = ++this.resizeVersion;
    const maskWidth = this.displayWidth < 600 ? this.displayWidth * 0.8 : this.displayWidth * 0.25;

    try {
      const mask = await createShape(
        catSvg,
        this.displayWidth / 2,
        this.displayHeight / 3,
        maskWidth
      );

      // ignore old results if the canvas has resized.
      if (version !== this.resizeVersion) return;

      this.maskFormation = new MaskFormation(mask);

      console.log("Shape mask ready");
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

  private update(delta: number): void {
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
  }

  private animate = (timestamp: number): void => {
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