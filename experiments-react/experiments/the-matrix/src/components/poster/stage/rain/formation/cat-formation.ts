import type { CatShapeMask } from "./cat-shape";

export default class CatFormation {
  private mask: CatShapeMask;

  constructor(mask: CatShapeMask) {
    this.mask = mask;
  }

  isInsideShape(x: number, y: number): boolean {
    const localX = Math.floor(x - this.mask.x);
    const localY = Math.floor(y - this.mask.y);

    // outside boundaries
    if (
      localX < 0 ||
      localY < 0 ||
      localX >= this.mask.width ||
      localY >= this.mask.height
    ) {
      return false;
    }

    const index = localY * this.mask.width + localX;

    return this.mask.alpha[index] > 128;
  }
}