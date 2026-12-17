export interface RainConfig {
  fontSize: number;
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
  fontSize: 20,
  minSpeed: 80,
  maxSpeed: 80,
  minLength: 30,
  maxLength: 50,
  fadeOpacity: 0.2,
  characterChangeInterval: 200,
  characters: "アカサタヤラワキチヒリウエケセテネオコホモヨロ", //"アカサタナハマヤラワガザダバパイキシチニヒミリウエケセテネヘメレオコソトノホモヨロ",
  colours: {
    head: "#A3E9C5",
    body: "#35c759",
    background: "#000000"
  }
};