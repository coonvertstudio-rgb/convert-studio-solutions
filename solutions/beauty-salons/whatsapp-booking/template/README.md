# Base técnica — salão com pré-agendamento pelo WhatsApp

Esta pasta contém uma base técnica reutilizável para adaptar sites de salões. Ela não é uma cópia do projeto Fulviane's e ainda precisa ser integrada a uma aplicação hospedeira para publicação.

## Regra da grade visual

- A grade deve ter **no mínimo 6 e no máximo 8 cards**.
- A oferta completa padrão usa 8 cards.
- Uma prévia pode usar de 6 a 8 cards.
- **Card não é sinônimo de serviço diferente.** Um mesmo serviço/categoria pode aparecer em vários cards quando cada um apresenta um trabalho, técnica ou resultado visual realmente distinto.
- Exemplo: loiros, alisamento, corte, dois resultados de unhas e dois trabalhos de estética podem formar 7 cards.
- Não repetir fotos, nem criar títulos diferentes para disfarçar o mesmo trabalho.
- Não inventar serviços para completar a grade. Se não houver seis trabalhos legítimos e imagens autorizadas, registrar a pendência e não apresentar a grade como pronta.

## Conteúdo

- `src/lib/salon-config.ts`: configuração por salão e validação de 6–8 cards.
- `src/lib/booking.ts`: montagem da mensagem de pré-agendamento.
- `src/components/ServiceGrid.tsx`: grade responsiva, repetição de categorias permitida e fallback para imagem pendente.
- `assets-manifest.example.json`: modelo de rastreio de origem e autorização das imagens.

## Integração

Base em React + TypeScript, Tailwind CSS e lucide-react. Ao integrar, adapte aliases de importação e tokens visuais ao projeto hospedeiro. O fluxo WhatsApp é uma solicitação de horário; não confirma nem reserva disponibilidade automaticamente.

## Personalização por cliente

Edite nome, tagline, telefone, títulos, categorias, descrições, CTAs, caminhos locais e textos alternativos. Use IDs únicos por card, mesmo quando dois cards representam a mesma categoria/serviço.

## Imagens

Use arquivos locais aprovados em `public/images/services/` ou no diretório de assets adotado pela aplicação. Não use URLs temporárias do CDN do Instagram como origem permanente. Leia `../docs/instagram-assets-workflow.md` antes de selecionar imagens.
