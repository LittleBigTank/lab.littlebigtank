
import {
  RAIN_CONFIG,
  type CharacterState
} from "./rain.config";

const random = (min: number, max: number): number =>
  Math.random() * (max - min) + min;

const randomInt = (min: number, max: number): number =>
  Math.floor(random(min, max + 1));

const randomCharacter = (): string => {
  const chars = RAIN_CONFIG.characters;
  return chars[Math.floor(Math.random() * chars.length)];
};

export class RainCharacter {
  x: number;
  y: number;
  fontSize: number;
  speed: number;
  glyph: string;
  state: CharacterState = "falling";
  targetX: number | null = null;
  targetY: number | null = null;
  changeTimer: number;

  constructor(
    x: number,
    y: number,
    fontSize: number,
    speed: number
  ) {
    this.x = x;
    this.y = y;
    this.fontSize = fontSize;
    this.speed = speed;
    this.glyph = randomCharacter();
    this.changeTimer = random(0, 500);
  }

  update(delta: number, moveStep = false): void {
    if (this.state === "forming" && this.targetX !== null && this.targetY !== null) {
      this.x += (this.targetX - this.x) * 0.04;
      this.y += (this.targetY - this.y) * 0.04;
      return;
    }

    if (this.state === "falling" && moveStep)
      this.y += this.fontSize; // move one glyph-height at a time
  }

  changeGlyph(delta: number): void {
    this.changeTimer -= delta * 1000;
    if (this.changeTimer > 0) return;

    this.glyph = randomCharacter();
    this.changeTimer = RAIN_CONFIG.characterChangeInterval;
  }
}

export interface RainColumnOptions {
  speedMultiplier?: number;
  lengthMultiplier?: number;
  opacity?: number;
}

export default class RainColumn {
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
      lengthMultiplier = 1,
      opacity = 1
    } = options;

    this.opacity = opacity;
    this.speed = random(RAIN_CONFIG.minSpeed, RAIN_CONFIG.maxSpeed) * speedMultiplier;
    this.stepInterval = this.fontSize / this.speed;
    this.stepTimer = random(0, this.stepInterval);

    const length = Math.max(
      3,
      Math.round(
        randomInt(
          RAIN_CONFIG.minLength,
          RAIN_CONFIG.maxLength
        ) * lengthMultiplier
      )
    );

    const headY = random(-height, height);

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

  update(delta: number): void {
    this.stepTimer -= delta;
    let moveStep = false;

    if (this.stepTimer <= 0) {
      moveStep = true;
      this.stepTimer += this.stepInterval;
    }

    this.characters.forEach(character => {
      character.update(delta, moveStep);
      character.changeGlyph(delta);
    });

    // recycle characters
    this.characters.forEach(character => {
      if (character.state === "falling" && character.y > this.height + this.fontSize) {
        character.y = 0 - this.characters.length * this.fontSize;
        character.glyph = randomCharacter();
      }
    });
  }

  draw(ctx: CanvasRenderingContext2D): void {
    const falling = this.characters.filter(
      character => character.state === "falling"
    );

    const head = falling.length
      ? falling.reduce((latest, character) =>
          character.y > latest.y ? character : latest
        )
      : null;

    ctx.save();

    ctx.font = `${this.fontSize}px monospace`;
    ctx.globalAlpha = this.opacity;

    this.characters.forEach(character => {
      if (character.state === "formed") {
        ctx.fillStyle = RAIN_CONFIG.colours.head;
        ctx.fillText(character.glyph, character.x, character.y);
        return;
      }

      if (character.state === "forming") {
        ctx.fillStyle = RAIN_CONFIG.colours.head;
        ctx.fillText(character.glyph, character.x, character.y);
        return;
      }

      const distance = head ? head.y - character.y : 0;
      const opacity = Math.max(
        0.12,
        1 - distance / (this.characters.length * this.fontSize)
      );

      ctx.fillStyle = character === head ? RAIN_CONFIG.colours.head : `rgba(53, 199, 89, ${opacity})`;
      ctx.fillText(character.glyph, character.x, character.y);
    });

    ctx.restore();
  }
}