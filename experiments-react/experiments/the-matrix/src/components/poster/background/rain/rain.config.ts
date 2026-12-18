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
    headInner: string;
    headOuter: string;
    bodyInner: string;
    bodyOuter: string;
    insideInner: string;
    insideOuter: string;
    background: string;
  };
}

export const RAIN_CONFIG: RainConfig = {
  fontSize: 20,
  minSpeed: 80,
  maxSpeed: 80,
  minLength: 20,
  maxLength: 60,
  fadeOpacity: 0.6,
  characterChangeInterval: 400,
  characters: "アカサタヤラワキチヒリウエケセテネオコホモヨロ", //"アカサタナハマヤラワガザダバパイキシチニヒミリウエケセテネヘメレオコソトノホモヨロ",
  colours: {
    headInner: "#A3E9C5",
    headOuter: "#83C9A5",
    bodyInner: "#35C759",
    bodyOuter: "#00FF41",
    insideInner: "#CAFFd4",
    insideOuter: "#00FF66",
    background: "#000000"
  }
};