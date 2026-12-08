# Base técnica — salão com pré-agendamento pelo WhatsApp

Esta pasta contém a primeira base técnica genérica da oferta. Ela não é uma cópia do projeto Fulviane's e ainda não constitui uma aplicação pronta para deploy.

## Conteúdo

- `src/lib/salon-config.ts`: configuração independente por salão e oito cards de serviços.
- `src/lib/booking.ts`: montagem da mensagem de pré-agendamento.
- `src/components/ServiceGrid.tsx`: grade responsiva com até oito cards, imagens e estado de fallback. A oferta padrão completa usa oito; uma prévia pode usar menos quando o perfil não comprovar oito serviços/imagens adequados.

## Integração

A base foi escrita em React + TypeScript e usa Tailwind CSS e lucide-react, compatíveis com a stack identificada no projeto de referência. Ao integrar, adapte os aliases de importação e tokens visuais ao projeto destino.

## Personalização por cliente

Edite apenas o objeto de configuração e os oito cards:
- nome, tagline e contatos;
- número de WhatsApp em formato internacional, somente dígitos;
- nome, categoria, descrição e CTA dos serviços;
- caminho local de cada imagem e texto alternativo.

Não inclua dados de outro salão. Cada cliente deve ter seus próprios textos, imagens autorizadas, contatos e serviços.

## Imagens

A grade aceita imagens locais versionadas no projeto. Para produção, prefira baixar e otimizar os arquivos aprovados e guardá-los em `public/images/services/` ou no diretório de assets adotado pela aplicação. Evite usar URLs temporárias do CDN do Instagram como origem de produção.

Leia `../docs/instagram-assets-workflow.md` para o fluxo de seleção e autorização de imagens. A seleção deve variar os procedimentos, corresponder cada foto ao serviço nomeado e reprovar imagens de baixa qualidade ou quase duplicadas. Nunca completar vagas com serviços ou imagens sem evidência. O arquivo `assets-manifest.example.json` registra oito slots, origem e estado de autorização. Depois de copiar o manifesto para a raiz do projeto do cliente e preencher os dados, valide com `node scripts/validate-salon-assets.mjs caminho/do/manifest.json`. O validador exige oito arquivos locais existentes e autorização registrada.
