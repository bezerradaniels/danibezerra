// Gera as versões da capa de cada artigo a partir de content/blog/capas/<slug>.(png|jpg|webp):
// WebP grande e pequeno para a página e JPG para o compartilhamento em redes e WhatsApp.
import { existsSync, mkdirSync, readdirSync, statSync } from 'node:fs';
import sharp from 'sharp';

const source = 'content/blog/capas';
const target = 'public/assets/blog';

export async function buildCovers() {
  mkdirSync(target, { recursive: true });
  const covers = readdirSync(source).filter((file) => /\.(png|jpe?g|webp)$/i.test(file));
  for (const post of readdirSync('content/blog').filter((file) => /^[^_].*\.md$/.test(file))) {
    const slug = post.replace(/\.md$/, '');
    const cover = covers.find((file) => file.replace(/\.\w+$/, '') === slug);
    if (!cover) throw new Error(`Falta a capa de ${post}: salve ${source}/${slug}.png (1200x630)`);

    const input = `${source}/${cover}`;
    const share = `${target}/${slug}.jpg`;
    if (existsSync(share) && statSync(share).mtimeMs > statSync(input).mtimeMs) continue;
    const image = sharp(input).resize(1200, 630, { fit: 'cover' });
    await image.clone().webp({ quality: 84 }).toFile(`${target}/${slug}.webp`);
    await image.clone().resize(640, 336).webp({ quality: 82 }).toFile(`${target}/${slug}-640.webp`);
    await image.clone().jpeg({ quality: 86 }).toFile(share);
  }
}
