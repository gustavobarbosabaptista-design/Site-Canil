# Site do Canil Kleine Lummel

Site estático publicado em https://www.canilkl.com.br

## O que tem em cada lugar

| Onde | O que é |
| --- | --- |
| `index.html` e os outros `.html` | As páginas do site. Ficam na raiz porque o nome do arquivo é o endereço da página. |
| `css/site.css` | O visual de todas as páginas. |
| `js/site.js` | O comportamento das páginas (galerias de fotos etc.). |
| `imagens/` | Fotos fixas do canil, logo e prêmio. |
| `fotos/` | Fotos dos filhotes, uma pasta por raça. `fotos/fotos.js` é gerado automaticamente. |
| `ferramentas/` | Scripts de manutenção. Não fazem parte do site. |
| `material-do-cliente/` | Áudios e arquivos enviados pelo cliente. Fica só no computador, não vai para o GitHub. |
| `robots.txt`, `sitemap.xml` | Arquivos para o Google. Ao criar uma página nova, inclua-a no `sitemap.xml`. |

## Trocar ou adicionar fotos de filhotes

1. Coloque as fotos novas em `fotos/spitz-branco/`, `fotos/spitz-alemao/` ou `fotos/shih-tzu/` (qualquer nome de arquivo).
2. Na pasta do site, rode: `node ferramentas/atualizar-fotos.mjs`

O script renomeia as fotos e regrava `fotos/fotos.js`.
