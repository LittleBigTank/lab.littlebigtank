import type { FormationTarget } from "./cat-shape";
import type { RainCharacter } from "../rain-column";

export default class CatFormation {
  private targets: FormationTarget[];
  private occupied = new Set<number>();

  constructor(targets: FormationTarget[]) {
    this.targets = targets;
  }

  assign(character: RainCharacter): boolean {
    let nearestIndex = -1;
    let nearestDistance = 100; //Infinity;

    this.targets.forEach((target, index) => {
      if (this.occupied.has(index)) return;

      const distance = Math.hypot(
        target.x - character.x,
        target.y - character.y
      );

      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearestIndex = index;
      }
    });

    if (nearestIndex === -1) return false;

    const target = this.targets[nearestIndex];
    character.targetX = target.x;
    character.targetY = target.y;
    character.state = "forming";

    this.occupied.add(nearestIndex);

    return true;
  }

  getTargetCount(): number {
    return this.targets.length;
  }
}