export type CharacterState =
  | "falling"
  | "forming"
  | "formed";

export interface RainConfig {
  fontSize: {
    min: number;
    max: number;
    widthDivisor: number;
  };
  minSpeed: number;
  maxSpeed: number;
  minLength: number;
  maxLength: number;
  fadeOpacity: number;
  characterChangeInterval: number;
  characters: string;
  colours: {
    head: string;
    body: string;
    background: string;
  };
}

export const RAIN_CONFIG: RainConfig = {
  fontSize: {
    min: 12,
    max: 18,
    widthDivisor: 65
  },
  minSpeed: 80,
  maxSpeed: 120,
  minLength: 8,
  maxLength: 24,
  fadeOpacity: 0.16,
  characterChangeInterval: 200, //120,
  characters: "アカサタナハマヤラワガザダバパイキシチニヒミリウエケセテネヘメレオコソトノホモヨロ012345789",
  colours: {
    head: "#d5ffdc",
    body: "#35c759",
    background: "#000000"
  }
};