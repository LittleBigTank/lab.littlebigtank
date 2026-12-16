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
  minSpeed: 60,
  maxSpeed: 60,
  minLength: 30,
  maxLength: 60,
  fadeOpacity: 0.2,
  characterChangeInterval: 200,
  characters: "アカサタヤラワキチヒリウエケセテネオコホモヨロ", //"アカサタナハマヤラワガザダバパイキシチニヒミリウエケセテネヘメレオコソトノホモヨロ",
  colours: {
    head: "#A3E9C5", // d5ffdc
    body: "#35c759",
    background: "#000000"
  }
};