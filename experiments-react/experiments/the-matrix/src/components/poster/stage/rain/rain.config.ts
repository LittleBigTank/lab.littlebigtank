export type CharacterState =
  | "falling";/*
  | "forming"
  | "formed";*/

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
  minSpeed: 130,
  maxSpeed: 130,
  minLength: 40,
  maxLength: 60,
  fadeOpacity: 0.16,
  characterChangeInterval: 200, //120,
  characters: "アカサタナハマヤラワガザダバパイキシチニヒミリウエケセテネヘメレオコソトノホモヨロ", //012345789",
  colours: {
    head: "#d5ffdc",
    body: "#35c759",
    background: "#000000"
  }
};