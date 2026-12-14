export interface FormationTarget {
  x: number;
  y: number;
}

export default async function createCatShape(
  svgUrl: string,
  centerX: number,
  centerY: number,
  targetWidth: number,
  spacing: number
): Promise<FormationTarget[]> {
  const image = new Image();
  image.src = svgUrl;
  await image.decode();

  // calculate dimensions
  const aspectRatio = image.naturalHeight / image.naturalWidth;
  const targetHeight = targetWidth * aspectRatio;

  // offscreen canvas for the mask
  const canvas = document.createElement("canvas");
  canvas.width = Math.ceil(targetWidth);
  canvas.height = Math.ceil(targetHeight);

  const ctx = canvas.getContext("2d");
  if (!ctx)
    throw new Error("Unable to create cat shape canvas");

  // draw SVG into the mask
  ctx.drawImage(image, 0, 0, canvas.width, canvas.height);

  // read pixel data
  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);

  const targets: FormationTarget[] = [];

  // points inside the silhouette
  for (let y = 0; y < canvas.height; y += spacing) {
    for (let x = 0; x < canvas.width; x += spacing) {
      const index = (y * canvas.width + x) * 4;
      const alpha = imageData.data[index + 3];

      if (alpha > 128) {
        targets.push({
          x: centerX - canvas.width / 2 + x,
          y: centerY - canvas.height / 2 + y
        });
      }
    }
  }

  return targets;
}