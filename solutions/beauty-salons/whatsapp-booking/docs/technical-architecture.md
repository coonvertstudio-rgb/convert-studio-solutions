# Arquitetura técnica — base de salões

## Objetivo

Criar uma base independente e configurável para entregar sites de salão sem alterar ou acoplar o projeto de qualquer cliente.

## Decisões iniciais

- Aplicação em React + TypeScript.
- Estilização com Tailwind CSS.
- Conteúdo do salão separado de componentes visuais.
- Oito cards de serviços destacados na oferta padrão.
- Imagens locais no projeto de cada cliente, com alt text.
- Pré-agendamento que prepara uma mensagem para WhatsApp.
- Confirmação de disponibilidade feita manualmente pelo salão no escopo padrão.

## Camadas

### Configuração
`src/lib/salon-config.ts` contém nome, tagline, WhatsApp e os oito cards. Não inserir conteúdo específico de cliente no código compartilhado.

### Apresentação
`src/components/ServiceGrid.tsx` renderiza a grade responsiva. A grade recebe os cards por propriedade e não conhece dados de nenhum salão.

### Pré-agendamento
`src/lib/booking.ts` constrói a mensagem e o link `wa.me`. A tela de formulário deve permanecer separada da grade.

### Assets
Imagens aprovadas ficam no projeto do cliente, em caminhos locais. Não utilizar links temporários do Instagram como dependência de produção.

## Integração com o projeto de referência

O projeto Fulviane's usa React 19, TypeScript, Tailwind 4, TanStack Start e lucide-react. A base inicial utiliza React, Tailwind e lucide-react e pode ser integrada a essa stack, mas os arquivos devem ser revisados e testados no projeto destino antes de publicação.

## Segurança e privacidade

- Nenhum token ou segredo no frontend.
- Não persistir dados de pré-agendamento sem necessidade.
- Não coletar dados sensíveis no formulário.
- Validar número do WhatsApp antes de gerar URL.
- Considerar acessibilidade, responsividade e desempenho de imagens.
- Funcionalidades adicionais exigem análise técnica e orçamento específico.

## Próximos passos técnicos

1. Integrar os arquivos iniciais em uma aplicação de demonstração independente.
2. Adicionar testes unitários para configuração e mensagem de WhatsApp.
3. Criar uma tela/arquivo de configuração por cliente.
4. Definir pipeline de otimização de imagens.
5. Testar personalização completa com um salão prospectado.
6. Medir esforço de configuração e revisar a oferta.
