import fs from 'fs';
import path from 'path';

const missingImages = [
  'public/images/services/ginning.jpg',
  'public/images/services/pressing.jpg',
  'public/images/services/procurement.jpg',
  'public/images/infrastructure/factoryExterior.jpg',
  'public/images/infrastructure/machinery1.jpg',
  'public/images/infrastructure/machinery2.jpg',
  'public/images/infrastructure/storageArea.jpg',
  'public/images/products/soyabean.jpg'
];

async function download(url, dest) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Unexpected response ${response.statusText}`);
  const arrayBuffer = await response.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);
  fs.writeFileSync(dest, buffer);
}

async function main() {
  for (let i = 0; i < missingImages.length; i++) {
    const dest = missingImages[i];
    // Adding random seed to get different images
    const url = `https://picsum.photos/seed/${i + 100}/800/600`;
    try {
      await download(url, path.join(process.cwd(), dest));
      console.log(`Downloaded Picsum placeholder for ${dest}`);
    } catch (e) {
      console.error(`Failed to download ${dest}:`, e.message);
    }
  }
}

main();
