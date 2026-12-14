
import RainColumn from "./rain-column";
import { RAIN_CONFIG } from "./rain.config";

import CatFormation from "./formation/cat-formation";
import createCatShape from "./formation/cat-shape";
import catSvg from "./formation/cat.svg";

const random = (min: number, max: number): number =>
  Math.random() * (max - min) + min;

export default class RainEngine {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;

  private catFormation: CatFormation | null = null;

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

    // void this.createFormation();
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

    // background
    /*const backgroundSize = this.fontSize * 0.75;
    const backgroundSpacing = backgroundSize * 2;

    for (
      let x = 0;
      x < width;
      x += backgroundSpacing
    ) {
      const offset = (Math.random() - 0.5) * backgroundSize * 0.5;
      addColumn(Math.max(0, Math.min(width, x + offset)), backgroundSize, 0.65, 0.8, 0.4);
    }*/

    // main
    for (
      let x = 0;
      x < width;
      x += this.fontSize
    ) {
      const offset = (Math.random() - 0.5) * this.fontSize * 0.25;
      addColumn(Math.max(0, Math.min(width, x + offset)), this.fontSize, 1, 1, 1);
    }

    // center
    /*const centreStart = width * 0.2;
    const centreEnd = width * 0.8;
    const centreSpacing = this.fontSize * 0.7;

    for (
      let x = centreStart;
      x < centreEnd;
      x += centreSpacing
    ) {
      const offset = (Math.random() - 0.5) * this.fontSize * 0.6;
      addColumn(Math.max(0, Math.min(width, x + offset)), this.fontSize, random(0.85, 1.2), random(0.85, 1.25), 0.9);
    }*/
  }

  private async createFormation(): Promise<void> {
    const version = ++this.resizeVersion;

    try {
      const targets = await createCatShape(
        catSvg,
        this.displayWidth / 2,
        this.displayHeight / 2,
        this.displayWidth * 0.25,
        this.fontSize
      );

      // ignore old results if the canvas has resized
      if (version !== this.resizeVersion) return;

      this.catFormation = new CatFormation(targets);

      console.log("Cat formation ready:", targets.length, "targets");
    } catch (error) {
      console.error("Unable to create cat formation:", error);
    }
  }

  private update(delta: number): void {
    this.assignCharacters();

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

  private assignCharacters(): void {
    if (!this.catFormation) return;

    // zone surrounding the cat
    const zoneWidth = this.displayWidth * 0.6;
    const zoneHeight = this.displayHeight * 0.6;
    const centerX = this.displayWidth / 2;
    const centerY = this.displayHeight / 2;

    this.columns.forEach(column => {
      column.characters.forEach(character => {
        if (character.state !== "falling") return;

        const insideZone =
          character.x > centerX - zoneWidth / 2 &&
          character.x < centerX + zoneWidth / 2 &&
          character.y > centerY - zoneHeight / 2 &&
          character.y < centerY + zoneHeight / 2;

        if (insideZone) {
          this.catFormation?.assign(character);
        }
      });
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