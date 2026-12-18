import { RAIN_CONFIG } from "./rain.config";

// helpers
import { getCharacterOpacity, hexToRgba, random, randomCharacter } from "./rain-helpers";

// classes
import { RainCharacter } from "./rain-character";

export interface RainColumnOptions {
  speedMultiplier?: number;
  opacity?: number;
}

export class RainColumn {
  x: number;
  height: number;
  fontSize: number;
  speed: number;
  opacity: number;
  characters: RainCharacter[];
  stepInterval: number;
  stepTimer: number;

  constructor(
    x: number,
    height: number,
    fontSize: number,
    options: RainColumnOptions = {}
  ) {
    this.x = x;
    this.height = height;
    this.fontSize = fontSize;

    const {
      speedMultiplier = 1,
      opacity = 1
    } = options;

    this.opacity = opacity;
    this.speed = random(RAIN_CONFIG.minSpeed, RAIN_CONFIG.maxSpeed) * speedMultiplier;
    this.stepInterval = this.fontSize / this.speed;
    this.stepTimer = random(0, this.stepInterval);

    const fontSizeDiff = RAIN_CONFIG.fontSize - this.fontSize;
    const length = Math.floor(random( RAIN_CONFIG.minLength, RAIN_CONFIG.maxLength)) + fontSizeDiff;
    const headY = Math.round(random(height * -2, -300) / this.fontSize) * this.fontSize;

    this.characters = Array.from(
      { length },
      (_, index) =>
        new RainCharacter(
          x,
          headY - index * fontSize,
          fontSize,
          this.speed
        )
    );
  }

  setX(
    x: number
  ): void {
    const difference = x - this.x;
    if (difference === 0) return;

    this.x = x;
    this.characters.forEach(character => {
      character.x += difference;
    });
  }

  resize(
    height: number
  ): void {
    this.height = height;
  }

  update(delta: number): void {
    this.stepTimer -= delta;

    let moveSteps = 0;

    while (this.stepTimer <= 0) {
      moveSteps++;
      this.stepTimer += this.stepInterval;
    }

    this.characters.forEach(character => {
      character.update(moveSteps);
      character.changeGlyph(delta);
    });

    // recycle once all characters are off screen
    if (this.characters.every(character => character.y > this.height + this.fontSize)) {
      const headY = Math.round(random(this.height * -1, -300) / this.fontSize) * this.fontSize;

      this.characters.forEach((character, i) => {
        character.y = (i * this.fontSize * -1) + headY;
        character.glyph = randomCharacter(RAIN_CONFIG.characters);
        character.isInsideShape = false;
      });
    }
  }

  drawCharacter(
    ctx: CanvasRenderingContext2D,
    fontSize: number,
    innerColour: string,
    outerColour: string,
    character: RainCharacter,
    opacity: number,
    xOffset: number,
    isInside: boolean
  ): void {
    const x = character.x + xOffset;
    const y = character.y;

    ctx.globalAlpha = this.opacity * opacity;
    ctx.font = `${fontSize}px monospace`;
    ctx.fillStyle = innerColour;

    // outer
    if (fontSize >= 20) {
      ctx.shadowColor = outerColour;
      ctx.shadowBlur = 30;
      ctx.fillText(character.glyph, x, y);
    }

    // mid
    if (fontSize >= 16 || isInside) {
      ctx.shadowBlur = 14;
      ctx.fillText(character.glyph, x, y);
    }

    // inner
    ctx.shadowBlur = 5;
    ctx.shadowColor = fontSize < 20 ? outerColour : innerColour;
    ctx.fillText(character.glyph, x, y);

    // reset
    ctx.shadowBlur = 0;
  }

  draw(ctx: CanvasRenderingContext2D): void {
    const head = this.characters.length
      ? this.characters.reduce((latest, character) =>
          character.y > latest.y ? character : latest
        )
      : null;

    ctx.save();

    this.characters.forEach((character, i) => {
      const isInside = character.isInsideShape;
      const isHead = !isInside && character === head;
      const tempFontSize = isInside ? this.fontSize * 1.2 : this.fontSize;

      const xOffset = isInside ? (tempFontSize - this.fontSize) * -0.5 : 0;
      const opacity = isInside
        ? getCharacterOpacity(this.characters.length, i, 10, 0.2)
        : getCharacterOpacity(this.characters.length, i, 20, 0.1, 0.8);

      const innerColour = isInside
        ? RAIN_CONFIG.colours.insideInner
        : isHead
          ? RAIN_CONFIG.colours.headInner
          : RAIN_CONFIG.colours.bodyInner;

      const outerColour = isInside
        ? RAIN_CONFIG.colours.insideOuter
        : isHead
          ? RAIN_CONFIG.colours.headOuter
          : RAIN_CONFIG.colours.bodyOuter;

      // draw

      this.drawCharacter(
        ctx,
        tempFontSize,
        innerColour,
        outerColour,
        character,
        opacity,
        xOffset,
        isInside
      );
    });

    ctx.restore();
  }
}