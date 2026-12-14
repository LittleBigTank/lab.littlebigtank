export interface CatShapeMask {
  x: number;
  y: number;
  width: number;
  height: number;
  alpha: Uint8ClampedArray;
}

export default async function createCatShape(
  svgUrl: string,
  centerX: number,
  centerY: number,
  targetWidth: number
): Promise<CatShapeMask> {
  const image = new Image();
  image.src = svgUrl;
  await image.decode();

  const aspectRatio = image.naturalHeight / image.naturalWidth;
  const targetHeight = targetWidth * aspectRatio;

  const canvas = document.createElement("canvas");
  canvas.width = Math.ceil(targetWidth);
  canvas.height = Math.ceil(targetHeight);

  const ctx = canvas.getContext("2d");
  if (!ctx)
    throw new Error("Unable to create cat shape canvas");

  ctx.drawImage(image, 0, 0, canvas.width, canvas.height);

  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);

  // store alpha channel
  const alpha = new Uint8ClampedArray(
    canvas.width * canvas.height
  );

  for (let i = 0; i < alpha.length; i++) {
    alpha[i] = imageData.data[i * 4 + 3];
  }

  return {
    x: centerX - canvas.width / 2,
    y: centerY - canvas.height / 2,
    width: canvas.width,
    height: canvas.height,
    alpha
  };
}