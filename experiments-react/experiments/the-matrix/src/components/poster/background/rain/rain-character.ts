import { RAIN_CONFIG } from "./rain.config";

// helpers
import { random, randomCharacter } from "./rain-helpers";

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
    this.glyph = randomCharacter(RAIN_CONFIG.characters);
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

    this.glyph = randomCharacter(RAIN_CONFIG.characters);
    this.changeTimer = RAIN_CONFIG.characterChangeInterval;
  }
}