# Site GPT Marketing Digital

Site institucional da GPT Marketing Digital, agência em Belo Horizonte com serviços de Google Meu Negócio, fotos 360 e tour virtual, sites e landing pages, tráfego pago, identidade visual e design para redes sociais.

O projeto foi reconstruído em Astro, com componentes reutilizáveis, diagnóstico interativo de seis perguntas, panorama 360 interativo e contato pelo WhatsApp.

## Requisitos

- Node.js 22.23.4 ou superior
- npm

## Instalação

```bash
npm install
```

## Desenvolvimento

```bash
npm run dev
```

Depois, abra o endereço mostrado no terminal. Por padrão, o Astro usa `http://localhost:4321`.

## Build de produção

```bash
npm run build
```

Os arquivos finais são gerados na pasta `dist/`. Para conferir o resultado localmente antes de publicar:

```bash
npm run preview
```

## Estrutura do projeto

```text
public/
  assets/              Imagens do site e panorama 360
  favicon.svg          Ícone do site
src/
  components/          Seções e componentes reutilizáveis
  data/site.ts         Dados da empresa, serviços e perguntas frequentes
  layouts/             Layout principal e metadados
  pages/index.astro    Página inicial
  scripts/             Diagnóstico interativo e panorama 360
  styles/global.css    Estilos globais
```

## Conteúdo e contato

Os textos, serviços e perguntas frequentes ficam centralizados em `src/data/site.ts`. O número de WhatsApp usado nos botões também fica nesse arquivo.

Contato pelo WhatsApp: (31) 98271-6894.
