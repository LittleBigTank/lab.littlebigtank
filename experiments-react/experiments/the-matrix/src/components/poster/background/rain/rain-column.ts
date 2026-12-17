import { RAIN_CONFIG } from "./rain.config";

const random = (min: number, max: number): number =>
  Math.random() * (max - min) + min;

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
  changeTimer: number;
  isInsideShape = false;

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

  update(
    moveSteps = 0
  ): void {
    if (moveSteps > 0)
      this.y += this.fontSize * moveSteps;
  }

  changeGlyph(
    delta: number
  ): void {
    this.changeTimer -= delta * 1000;
    if (this.changeTimer > 0) return;

    this.glyph = randomCharacter();
    this.changeTimer = RAIN_CONFIG.characterChangeInterval;
  }
}

export interface RainColumnOptions {
  speedMultiplier?: number;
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
      opacity = 1
    } = options;

    this.opacity = opacity;
    this.speed = random(RAIN_CONFIG.minSpeed, RAIN_CONFIG.maxSpeed) * speedMultiplier;
    this.stepInterval = this.fontSize / this.speed;
    this.stepTimer = random(0, this.stepInterval);

    const length = Math.max(
      6,
      Math.floor(
        random(
          RAIN_CONFIG.minLength,
          RAIN_CONFIG.maxLength
        )
      )
    );

    const headY = random(height * -1.5, -300);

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
      character.glyph = randomCharacter();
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

    this.characters.forEach(character => {
      const distance = head ? head.y - character.y : 0;
      const opacity = Math.max(
        0.1,
        1 - distance / (this.characters.length * this.fontSize)
      );

      if (character.isInsideShape) {
        ctx.save();

        ctx.globalAlpha = this.opacity;
        //ctx.font = `${Math.floor(this.fontSize * 1.25)}px monospace`;
        ctx.font = `${this.fontSize}px monospace`;
        ctx.fillStyle = "#caffd4";
        ctx.shadowColor = "#35ff75";
        ctx.shadowBlur = 12;
        ctx.fillText(character.glyph, character.x, character.y);
        ctx.restore();
      } else {
        ctx.globalAlpha = this.opacity;
        ctx.font = `${this.fontSize}px monospace`;
        ctx.fillStyle = character === head ? RAIN_CONFIG.colours.head : `rgba(53, 199, 89, ${opacity})`;
        ctx.fillText(character.glyph, character.x, character.y);
      }
    });

    ctx.restore();
  }
}