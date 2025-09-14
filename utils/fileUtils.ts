

export const fileToBase64 = (file: File): Promise<{ base64: string; mimeType: string }> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      const base64 = result.split(',')[1];
      if (base64) {
        resolve({ base64, mimeType: file.type });
      } else {
        reject(new Error("Failed to read file as Base64."));
      }
    };
    reader.onerror = (error) => reject(error);
  });
};

export const dataUrlToFile = async (dataUrl: string, filename: string): Promise<File> => {
    const res = await fetch(dataUrl);
    const blob = await res.blob();
    return new File([blob], filename, { type: blob.type });
};

/**
 * Loads an image from a data URL.
 * @param dataUrl The data URL of the image.
 * @returns A Promise that resolves with the loaded HTMLImageElement.
 */
export const loadImage = (dataUrl: string): Promise<HTMLImageElement> => {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = () => resolve(img);
        img.onerror = (err) => reject(new Error("Failed to load image from data URL."));
        img.src = dataUrl;
    });
};

/**
 * Resizes a source image to match the dimensions of a target image.
 * @param sourceDataUrl The data URL of the image to resize.
 * @param targetImage The loaded HTMLImageElement with the target dimensions.
 * @returns A Promise that resolves with the data URL of the resized image.
 */
export const resizeImageToMatch = (sourceDataUrl: string, targetImage: HTMLImageElement): Promise<string> => {
     return new Promise((resolve, reject) => {
       const canvas = document.createElement('canvas');
       const ctx = canvas.getContext('2d');
       if (!ctx) {
         return reject(new Error("Could not get canvas context."));
       }
       
       const sourceImage = new Image();
       sourceImage.crossOrigin = "anonymous";
       sourceImage.onload = () => {
         canvas.width = targetImage.naturalWidth;
         canvas.height = targetImage.naturalHeight;
         
         ctx.drawImage(sourceImage, 0, 0, canvas.width, canvas.height);
         resolve(canvas.toDataURL('image/png'));
       };
       sourceImage.onerror = () => reject(new Error("Failed to load source image for resizing."));
       sourceImage.src = sourceDataUrl;
     });
};


/**
 * Converts a string to its binary representation.
 * @param text The string to convert.
 * @returns A string of 0s and 1s.
 */
const textToBinary = (text: string): string => {
    return text.split('').map(char => {
        return char.charCodeAt(0).toString(2).padStart(8, '0');
    }).join('');
};

/**
 * Embeds an invisible watermark into an image using steganography (LSB).
 * @param imageUrl The data URL of the image to watermark.
 * @param text The text to embed.
 * @returns A Promise that resolves with the data URL of the watermarked image.
 */
export const embedWatermark = (imageUrl: string, text: string): Promise<string> => {
    return new Promise((resolve, reject) => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        if (!ctx) {
            return reject(new Error("Could not get canvas context."));
        }

        const img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = () => {
            canvas.width = img.width;
            canvas.height = img.height;
            ctx.drawImage(img, 0, 0);

            const watermarkText = text + "::END"; // Add a delimiter
            const binaryMessage = textToBinary(watermarkText);
            const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
            const data = imageData.data;

            if (binaryMessage.length > data.length / 4 * 3) {
                 console.warn("Watermark is too long for the image. Skipping.");
                 return resolve(imageUrl); // Return original if too long
            }

            let messageIndex = 0;
            for (let i = 0; i < data.length && messageIndex < binaryMessage.length; i += 4) {
                // Embed in R, G, B channels
                for (let j = 0; j < 3 && messageIndex < binaryMessage.length; j++) {
                    const bit = parseInt(binaryMessage[messageIndex], 2);
                    // Clear the LSB and then set it
                    data[i + j] = (data[i + j] & 0xFE) | bit;
                    messageIndex++;
                }
            }

            ctx.putImageData(imageData, 0, 0);
            resolve(canvas.toDataURL('image/png'));
        };
        img.onerror = () => reject(new Error("Failed to load image for watermarking."));
        img.src = imageUrl;
    });
};

/**
 * Programmatically triggers a file download for a given data URL.
 * @param url The data URL of the file to download.
 * @param filename The desired name for the downloaded file.
 */
export const downloadImage = (url: string, filename: string) => {
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

/**
 * Adds a hand-written style annotation overlay to a moodboard image.
 * Draws playful markers, arrows and small notes in English.
 */
export const addAnnotationOverlay = async (imageUrl: string): Promise<string> => {
  const base = await loadImage(imageUrl);
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return imageUrl;

  canvas.width = base.naturalWidth;
  canvas.height = base.naturalHeight;
  ctx.drawImage(base, 0, 0);

  // Common styles
  const notes = [
    'brand: ____',
    'source: ____',
    'fit ✓',
    'color palette',
  ];
  const colors = ['#EF476F', '#FFD166', '#06D6A0', '#118AB2'];
  const pick = (arr: string[]) => arr[Math.floor(Math.random() * arr.length)];

  // Handwritten-like text
  ctx.textBaseline = 'top';
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  const drawNote = (text: string, x: number, y: number, color: string) => {
    ctx.save();
    ctx.fillStyle = color;
    ctx.strokeStyle = color;
    ctx.globalAlpha = 0.9;
    ctx.font = `${Math.max(16, Math.floor(canvas.width * 0.012))}px "Comic Sans MS", "Marker Felt", cursive`;
    ctx.fillText(text, x, y);
    // underline squiggle
    const w = ctx.measureText(text).width;
    ctx.beginPath();
    const baseY = y + Math.max(16, Math.floor(canvas.width * 0.012)) + 3;
    for (let i = 0; i < w; i += 6) {
      ctx.lineTo(x + i, baseY + (i % 12 < 6 ? 1 : -1));
    }
    ctx.stroke();
    ctx.restore();
  };

  const drawArrow = (x1: number, y1: number, x2: number, y2: number, color: string) => {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = Math.max(2, Math.floor(canvas.width * 0.002));
    ctx.globalAlpha = 0.9;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    // arrow head
    const angle = Math.atan2(y2 - y1, x2 - x1);
    const len = Math.max(10, Math.floor(canvas.width * 0.01));
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - len * Math.cos(angle - Math.PI / 6), y2 - len * Math.sin(angle - Math.PI / 6));
    ctx.lineTo(x2 - len * Math.cos(angle + Math.PI / 6), y2 - len * Math.sin(angle + Math.PI / 6));
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
    ctx.restore();
  };

  const W = canvas.width;
  const H = canvas.height;

  // Place several notes and arrows in corners/random spots
  const placements = [
    [Math.floor(W * 0.04), Math.floor(H * 0.05)],
    [Math.floor(W * 0.7), Math.floor(H * 0.08)],
    [Math.floor(W * 0.08), Math.floor(H * 0.7)],
    [Math.floor(W * 0.65), Math.floor(H * 0.72)],
  ];
  placements.forEach(([x, y]) => {
    const c = pick(colors);
    drawNote(pick(notes), x, y, c);
    drawArrow(x + 10, y + 30, x + 80, y + 80, c);
  });

  // Tape corners effect (simple rectangles)
  const tape = (x: number, y: number, rotate: number) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotate);
    ctx.globalAlpha = 0.35;
    ctx.fillStyle = '#F5E6A7';
    ctx.fillRect(-W * 0.02, -H * 0.005, W * 0.08, H * 0.015);
    ctx.restore();
  };
  tape(W * 0.15, H * 0.12, -0.15);
  tape(W * 0.85, H * 0.18, 0.1);

  return canvas.toDataURL('image/png');
};

/**
 * Build a simple side-by-side comparison (reference vs result) with labels.
 */
export const buildTwoPanelComparison = async (
  leftUrl: string,
  leftLabel: string,
  rightUrl: string,
  rightLabel: string,
): Promise<string> => {
  const left = await loadImage(leftUrl);
  const right = await loadImage(rightUrl);
  const h = Math.max(left.naturalHeight, right.naturalHeight);
  const scaleLeft = h / left.naturalHeight;
  const scaleRight = h / right.naturalHeight;
  const wLeft = Math.round(left.naturalWidth * scaleLeft);
  const wRight = Math.round(right.naturalWidth * scaleRight);
  const padding = 24;
  const labelH = 36;
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return rightUrl;
  canvas.width = wLeft + wRight + padding * 3;
  canvas.height = h + labelH + padding * 3;
  // bg
  ctx.fillStyle = '#0b0b0b';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  // draw images
  const xLeft = padding;
  const xRight = padding * 2 + wLeft;
  const yImg = padding;
  ctx.drawImage(left, xLeft, yImg, wLeft, h);
  ctx.drawImage(right, xRight, yImg, wRight, h);
  // labels
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 16px system-ui, -apple-system, Segoe UI, Roboto, sans-serif';
  ctx.globalAlpha = 0.9;
  ctx.fillText(leftLabel, xLeft, yImg + h + padding);
  ctx.fillText(rightLabel, xRight, yImg + h + padding);
  return canvas.toDataURL('image/png');
};
