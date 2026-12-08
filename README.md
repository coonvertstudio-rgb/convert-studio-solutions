# Convert Studio Solutions

Repositório central de documentação, especificações e bases reutilizáveis das soluções produtizadas da Convert Studio.

## Objetivo

Organizar ofertas digitais repetíveis sem misturar o código-base com projetos e dados de clientes. Cada projeto de cliente permanece em seu próprio repositório.

## Princípios

- Serviços produtizados são o núcleo comercial: escopo e processo previsíveis, com personalização controlada.
- Projetos especiais podem ser orçados separadamente.
- Produtos digitais próprios são uma frente de evolução, orientada por validação de demanda.
- Componentes compartilháveis não devem carregar dados, credenciais, imagens ou informações particulares de clientes.
- WhatsApp é o canal prioritário de atendimento; a comunicação é predominantemente assíncrona.
- Chamadas e reuniões podem ser utilizadas quando agregarem valor; reuniões por vídeo são preferencialmente agendadas.

## Estrutura

```
docs/
  operating-principles.md
  productization-method.md
solutions/
  beauty-salons/
    whatsapp-booking/
      product-spec.md
      scope-and-options.md
      client-onboarding.md
      delivery-process.md
      acceptance-criteria.md
      reference-implementation.md
```

## Primeira oferta

**Site para Salões de Beleza com Pré-agendamento pelo WhatsApp.**

A especificação está em `solutions/beauty-salons/whatsapp-booking/`.

## Projetos de referência

A implementação de Fulviane's é uma referência técnica e comercial de projeto entregue. Seu repositório permanece independente e intacto. Nenhum dado, ativo, política, configuração de rastreamento ou conteúdo específico daquele salão é padrão desta oferta.

## Estado

Documentação inicial em elaboração. O escopo descrito é a definição comercial-base, não uma declaração de que todos os componentes já foram extraídos para uma biblioteca reutilizável ou que todas as opções adicionais estejam implementadas.
