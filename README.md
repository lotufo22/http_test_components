# http_test

Aplicação de estudo para testar o [shadcn/ui](https://ui.shadcn.com) com React, Vite e Tailwind CSS. A tela é uma listagem de produtos com filtro, tabela e um diálogo de cadastro.

> Os dados são fictícios e fixos no código. Ainda não há chamadas HTTP, persistência nem lógica de filtro ou cadastro.

## Tecnologias

| Tecnologia | Versão | Uso |
| --- | --- | --- |
| React | 19 | Interface |
| TypeScript | 6 | Tipagem |
| Vite | 8 | Servidor de desenvolvimento e build |
| Tailwind CSS | 4 | Estilos (via `@tailwindcss/vite`) |
| shadcn/ui | 4 (CLI) | Componentes, no estilo `base-nova` |
| Base UI | 1 | Primitivos usados pelos componentes |
| Lucide | 1 | Ícones |
| Geist | variável | Fonte |

## Como rodar

Pré-requisitos: Node.js 20.19+ ou 22.12+ e [pnpm](https://pnpm.io).

```bash
pnpm install
pnpm dev
```

A aplicação abre em `http://localhost:5173` (porta padrão do Vite).

| Comando | O que faz |
| --- | --- |
| `pnpm dev` | Inicia o servidor de desenvolvimento |
| `pnpm build` | Checa os tipos e gera a versão de produção em `dist/` |
| `pnpm preview` | Serve o build localmente |

## Estrutura

```
src/
├── components/ui/   # componentes gerados pelo shadcn
├── lib/utils.ts     # função cn() para combinar classes
├── App.tsx          # tela de produtos
├── global.css       # Tailwind e variáveis do tema (claro e escuro)
└── main.tsx         # ponto de entrada
```

O alias `@/` aponta para `src/`.

## Componentes do shadcn/ui

| Componente | Onde é usado |
| --- | --- |
| `Button` | Filtrar, Novo Produto, Cancelar e Salvar |
| `Input` | Campos do filtro |
| `Label` | Rótulos do formulário no diálogo |
| `Dialog` | Cadastro de produto |
| `Table` | Listagem de produtos |
| `Pagination` | Instalado, ainda não usado |

### Adicionando componentes

Rode o comando abaixo para que adicione os componentes desejados. O arquivo `components.json` aponta para o arquivo css do projeto em `src/global.css`.

```bash
pnpm dlx shadcn@latest add card
```

O código é copiado para `src/components/ui/` e pode ser editado livremente.

### O que observar no estudo

Com o Base UI, a troca do elemento renderizado é feita pela prop `render` (em vez do `asChild`, comum em exemplos baseados em Radix):

```tsx
<DialogTrigger render={<Button />}>Novo Produto</DialogTrigger>
```