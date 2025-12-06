import { writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function main() {
  const outDir = path.join(__dirname, '..', 'temp');
  await mkdir(outDir, { recursive: true });
  const data = {
    generatedAt: new Date().toISOString(),
    models: [
      { name: 'stub-model', provider: 'local', version: '0.0.1' }
    ]
  };
  await writeFile(path.join(outDir, 'llms.json'), JSON.stringify(data, null, 2), 'utf8');
  console.log('[generate-llms] Arquivo temp/llms.json criado.');
}

main().catch(err => {
  console.error('[generate-llms] Erro (ignorável):', err);
  // Não relança para não quebrar o build
});
