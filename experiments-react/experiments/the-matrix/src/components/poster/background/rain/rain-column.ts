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

    const length = Math.max(
      10,
      Math.floor(
        random(
          RAIN_CONFIG.minLength,
          RAIN_CONFIG.maxLength
        )
      )
    );

    const headY = Math.round(random(height * -1.5, -300));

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

    // if off screen, recycle
    this.characters.forEach(character => {
      if (character.y <= this.height + this.fontSize)
        return;

      character.y = 0 - this.characters.length * this.fontSize;
      character.glyph = randomCharacter(RAIN_CONFIG.characters);
      character.isInsideShape = false;
    });
  }

  draw(ctx: CanvasRenderingContext2D): void {
    const head = this.characters.length
      ? this.characters.reduce((latest, character) =>
          character.y > latest.y ? character : latest
        )
      : null;

    ctx.save();

    this.characters.forEach((character, i) => {
      ctx.save();

      const distance = head ? head.y - character.y : 0;
      let xOffset = 0;

      if (character.isInsideShape) {
        const tempFontSize = this.fontSize * 1.2;
        const opacity = getCharacterOpacity(this.characters.length, i, 5, 0.4);
        ctx.globalAlpha = this.opacity;
        ctx.font = `${tempFontSize}px monospace`;
        ctx.fillStyle = hexToRgba(RAIN_CONFIG.colours.inside, opacity);
        ctx.shadowColor = RAIN_CONFIG.colours.insideShadow;
        ctx.shadowBlur = 12;
        xOffset = (tempFontSize - this.fontSize) * -0.5;
      } else {
        const maxOpacity = 0.8;
        const opacity = getCharacterOpacity(this.characters.length, i, 20, 0.1, maxOpacity);
        ctx.globalAlpha = this.opacity;
        ctx.font = `${this.fontSize}px monospace`;
        ctx.fillStyle = character === head ?  hexToRgba(RAIN_CONFIG.colours.head, maxOpacity) : hexToRgba(RAIN_CONFIG.colours.body, opacity);
        ctx.shadowColor = character === head ? RAIN_CONFIG.colours.headShadow : RAIN_CONFIG.colours.bodyShadow;
        ctx.shadowBlur = 8;
      }

      ctx.fillText(character.glyph, character.x + xOffset, character.y);
      ctx.restore();
    });

    ctx.restore();
  }
}