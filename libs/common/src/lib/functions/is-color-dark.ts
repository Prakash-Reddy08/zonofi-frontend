export function isColorDark(color: string): boolean {
  let r: number | undefined, g: number | undefined, b: number | undefined;

  // Handle HEX colors (#RRGGBB or #RGB)
  if (color.startsWith('#')) {
    const hex = color.replace('#', '');
    if (hex.length === 3) {
      r = parseInt(hex[0] + hex[0], 16);
      g = parseInt(hex[1] + hex[1], 16);
      b = parseInt(hex[2] + hex[2], 16);
    } else if (hex.length === 6) {
      r = parseInt(hex.slice(0, 2), 16);
      g = parseInt(hex.slice(2, 4), 16);
      b = parseInt(hex.slice(4, 6), 16);
    }
  }
  // Handle rgb(x, y, z)
  else if (color.startsWith('rgb')) {
    const rgb = color.match(/\d+/g);
    [r, g, b] = rgb?.map(Number) ?? [0, 0, 0];
  } else {
    throw new Error('Unsupported color format');
  }

  if (r === undefined || g === undefined || b === undefined) {
    throw new Error('Invalid color format');
  }

  // Normalize RGB values to 0-1 range
  r = (r ?? 0) / 255;
  g = (g ?? 0) / 255;
  b = (b ?? 0) / 255;

  // Apply gamma correction (sRGB to linear RGB)
  const gammaCorrect = (value: number): number => {
    return value <= 0.03928
      ? value / 12.92
      : Math.pow((value + 0.055) / 1.055, 2.4);
  };

  const rLinear = gammaCorrect(r);
  const gLinear = gammaCorrect(g);
  const bLinear = gammaCorrect(b);

  // Calculate relative luminance using W3C formula
  const luminance = 0.2126 * rLinear + 0.7152 * gLinear + 0.0722 * bLinear;

  // Return true if dark (luminance < 0.5), false if light
  return luminance < 0.5;
}
