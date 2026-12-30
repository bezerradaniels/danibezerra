// Imagens do portfólio e dos clientes enviadas pelo painel: content/trabalhos/<nome>.(png|jpg|webp)
// vira public/assets/trabalhos/<nome>.webp. As mais antigas já estão em public/assets.
import { existsSync, mkdirSync, readFileSync, readdirSync } from 'node:fs';
import sharp from 'sharp';

const source = 'content/trabalhos';
const target = 'public/assets/trabalhos';

export async function buildWorks() {
  if (existsSync(source)) {
    mkdirSync(target, { recursive: true });
    // O nome leva um trecho do conteúdo: se já existe, é a mesma imagem.
    for (const file of readdirSync(source)) {
      const output = `${target}/${file.replace(/\.\w+$/, '')}.webp`;
      if (!existsSync(output)) await sharp(`${source}/${file}`).webp({ quality: 88 }).toFile(output);
    }
  }
  const { portfolio, clientes } = JSON.parse(readFileSync('content/trabalhos.json', 'utf8'));
  for (const { nome, imagem } of [...portfolio, ...clientes])
    if (!existsSync(`public${imagem}`)) throw new Error(`Falta a imagem de ${nome}: ${imagem}`);
}
