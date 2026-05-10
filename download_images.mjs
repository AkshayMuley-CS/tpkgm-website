import fs from 'fs';
import path from 'path';

const images = [
  // Services
  { url: 'https://images.unsplash.com/photo-1580975878411-dc587a6e1189?auto=format&fit=crop&q=80&w=800', dest: 'public/images/services/ginning.jpg' },
  { url: 'https://images.unsplash.com/photo-1506509890850-7171e5138f29?auto=format&fit=crop&q=80&w=800', dest: 'public/images/services/pressing.jpg' },
  { url: 'https://images.unsplash.com/photo-1620023472093-6c8ea31535eb?auto=format&fit=crop&q=80&w=800', dest: 'public/images/services/procurement.jpg' },
  // Infrastructure
  { url: 'https://images.unsplash.com/photo-1542456384-0dc069e222cc?auto=format&fit=crop&q=80&w=800', dest: 'public/images/infrastructure/factoryExterior.jpg' },
  { url: 'https://images.unsplash.com/photo-1580975878411-dc587a6e1189?auto=format&fit=crop&q=80&w=800', dest: 'public/images/infrastructure/machinery1.jpg' },
  { url: 'https://images.unsplash.com/photo-1506509890850-7171e5138f29?auto=format&fit=crop&q=80&w=800', dest: 'public/images/infrastructure/machinery2.jpg' },
  { url: 'https://images.unsplash.com/photo-1620023472093-6c8ea31535eb?auto=format&fit=crop&q=80&w=800', dest: 'public/images/infrastructure/storageArea.jpg' },
  // Products
  { url: 'https://images.unsplash.com/photo-1599813292434-60195d522777?auto=format&fit=crop&q=80&w=800', dest: 'public/images/products/soyabean.jpg' },
];

async function download(url, dest) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Unexpected response ${response.statusText}`);
  const arrayBuffer = await response.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);
  fs.writeFileSync(dest, buffer);
}

async function main() {
  for (const img of images) {
    try {
      await download(img.url, path.join(process.cwd(), img.dest));
      console.log(`Downloaded ${img.dest}`);
    } catch (e) {
      console.error(`Failed to download ${img.dest}:`, e.message);
    }
  }
}

main();
