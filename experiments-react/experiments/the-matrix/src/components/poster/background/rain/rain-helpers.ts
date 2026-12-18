export const random = (min: number, max: number): number =>
  Math.random() * (max - min) + min;

export const randomCharacter = (
  characters: string
): string =>
  characters[Math.floor(Math.random() * characters.length)];

export const hexToRgba = (
  hex: string,
  opacity: number
): string => {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);

  return `rgba(${r}, ${g}, ${b}, ${opacity})`;
}