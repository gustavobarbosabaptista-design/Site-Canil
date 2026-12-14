// Renomeia as fotos dos filhotes para nomes bons para o Google e atualiza a lista do site.
//
// Como usar:
//   1. Jogue as fotos novas em  fotos/spitz-branco/,  fotos/spitz-alemao/  ou  fotos/shih-tzu/  (qualquer nome).
//      Spitz branco vai SEMPRE em  fotos/spitz-branco/ : o site mostra essa pasta antes dos outros Spitz.
//   2. Na pasta do site, rode:  node ferramentas/atualizar-fotos.mjs
//
// As fotos viram  filhote-de-spitz-alemao-a-venda-01.jpg, -02.jpg ...  (sem nome do filhote)
// e o arquivo fotos/fotos.js é regravado. O site mostra as fotos nessa ordem.
import { readdirSync, renameSync, writeFileSync } from 'node:fs';
import { dirname, extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..', 'fotos');
const racas = ['spitz-branco', 'spitz-alemao', 'shih-tzu'];
const ehFoto = (f) => /\.(jpe?g|png|webp|avif)$/i.test(f);
const lista = {};

for (const raca of racas) {
  const pasta = join(raiz, raca);
  const padrao = new RegExp(`^filhote-de-${raca}-a-venda-(\\d+)\\.[a-z]+$`);
  const todas = readdirSync(pasta).filter(ehFoto).sort();
  const prontas = todas.filter((f) => padrao.test(f));
  const novas = todas.filter((f) => !padrao.test(f));
  let n = prontas.reduce((m, f) => Math.max(m, Number(f.match(padrao)[1])), 0);
  for (const f of novas) {
    n += 1;
    const nome = `filhote-de-${raca}-a-venda-${String(n).padStart(2, '0')}${extname(f).toLowerCase().replace('.jpeg', '.jpg')}`;
    renameSync(join(pasta, f), join(pasta, nome));
    console.log(`${raca}: ${f} -> ${nome}`);
  }
  lista[raca] = readdirSync(pasta).filter((f) => padrao.test(f)).sort();
  console.log(`${raca}: ${lista[raca].length} foto(s) no site`);
}

writeFileSync(join(raiz, 'fotos.js'), `// Gerado por atualizar-fotos.mjs. Não edite à mão.\nwindow.FOTOS = ${JSON.stringify(lista, null, 2)};\n`);
