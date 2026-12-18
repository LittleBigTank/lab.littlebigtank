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
    headShadow: string;
    body: string;
    bodyShadow: string;
    inside: string;
    insideShadow: string;
    background: string;
  };
}

export const RAIN_CONFIG: RainConfig = {
  fontSize: 20,
  minSpeed: 80,
  maxSpeed: 80,
  minLength: 20,
  maxLength: 50,
  fadeOpacity: 0.6,
  characterChangeInterval: 200,
  characters: "アカサタヤラワキチヒリウエケセテネオコホモヨロ", //"アカサタナハマヤラワガザダバパイキシチニヒミリウエケセテネヘメレオコソトノホモヨロ",
  colours: {
    head: "#A3E9C5",
    headShadow: "#83C9A5",
    body: "#35C759",
    bodyShadow: "#15A739",
    inside: "#CAFFd4",
    insideShadow: "#35FF75",
    background: "#000000"
  }
};