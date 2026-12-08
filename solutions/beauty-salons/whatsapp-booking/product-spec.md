# Especificação do serviço — Site para Salões de Beleza com Pré-agendamento pelo WhatsApp

- **Status:** primeira especificação comercial
- **Versão:** 0.2
- **Área:** soluções produtizadas / beleza
- **Modelo:** serviço de desenvolvimento personalizado sobre uma base técnica reutilizável

## 1. Resumo da oferta

Desenvolvimento de um site institucional personalizado para salões de beleza, com apresentação dos serviços e trabalhos do estabelecimento e um fluxo de pré-agendamento que organiza as preferências do visitante e prepara uma mensagem para envio ao WhatsApp do salão.

O site facilita a descoberta dos serviços e a solicitação de horários. O estabelecimento continua responsável por verificar disponibilidade e confirmar o agendamento.

## 2. Público

Salões de beleza e estabelecimentos do segmento que precisam apresentar seus serviços profissionalmente na web e oferecer um caminho simples para receber solicitações de horário.

A adequação de cada lead deve ser validada individualmente. Não presumir que todo salão precise de um site ou que tenha o mesmo processo de atendimento.

## 3. Proposta de valor

- Reunir informações importantes do salão em um endereço próprio.
- Apresentar serviços e trabalhos com organização visual.
- Facilitar o contato e a solicitação de horário.
- Reduzir a troca inicial de mensagens necessária para entender o pedido do cliente final.
- Permitir que o salão confirme a disponibilidade diretamente.

## 4. Escopo padrão proposto

### 4.1 Site institucional

- Página responsiva para celular, tablet e desktop.
- Identidade visual adaptada ao salão.
- Apresentação do estabelecimento.
- Informações de contato e localização fornecidas pelo cliente.
- Chamadas para ação que direcionam ao contato ou ao pré-agendamento.

### 4.2 Catálogo visual de serviços — oito cards

- Exatamente oito cards destacados na grade padrão.
- Cada card apresenta foto, nome do serviço, categoria e descrição curta.
- CTA direciona para o pré-agendamento com o serviço selecionado.
- Imagens devem representar serviços reais do salão e estar autorizadas para uso.
- Conteúdo e ordem dos oito cards são configurados conforme os serviços mais relevantes daquele estabelecimento.
- Serviços adicionais podem ser apresentados em texto ou em outra seção, conforme o escopo aprovado; a grade padrão mantém oito destaques.
- Informação de preço somente conforme orientação do cliente; por padrão, não presumir nem publicar valores.

### 4.3 Trabalhos e portfólio

- Galeria complementar de trabalhos, resultados ou ambiente quando fizer sentido para o projeto.
- Conteúdo e imagens fornecidos ou autorizados pelo salão.
- Nenhuma imagem de cliente ou profissional será reutilizada de outro projeto sem autorização específica.

### 4.4 Pré-agendamento pelo WhatsApp

Fluxo padrão proposto:
1. Visitante seleciona um dos serviços destacados.
2. Informa preferências de profissional, quando aplicável.
3. Pode indicar data e período preferidos.
4. Pode incluir observação não sensível e opcional.
5. Revisa o resumo da solicitação.
6. Aciona o WhatsApp com uma mensagem pré-preenchida.
7. Salão verifica a disponibilidade e confirma manualmente.

Campos devem ser configurados conforme o processo real do estabelecimento. Informações opcionais devem permanecer opcionais sempre que possível.

### 4.5 Publicação

- Preparação e publicação do site.
- Configuração técnica do domínio conforme acesso e titularidade acordados.
- Verificação funcional em dispositivos e navegadores comuns.
- Entrega dos links e orientações básicas de uso.

## 5. Funcionalidades complementares — orçamento à parte

Os itens abaixo não integram o escopo padrão. Podem ser avaliados e implementados mediante orçamento adicional, prazo e requisitos específicos:

- Agenda sincronizada ou disponibilidade em tempo real.
- Painel administrativo para equipe ou gestão.
- Confirmações, lembretes e automações.
- Pagamentos online, sinal ou checkout.
- Integrações com sistemas externos.
- Gestão de clientes, histórico e cadastro.
- Múltiplas unidades, profissionais e regras complexas de agenda.
- Relatórios e analytics avançados.
- Pixel de publicidade e eventos de conversão.
- Política de privacidade ou documentos personalizados que exijam levantamento específico.
- Funcionalidades adicionais solicitadas pelo estabelecimento.

A viabilidade depende de APIs, fornecedores, contas, permissões, custos recorrentes, requisitos legais e infraestrutura. Não apresentar esses itens como disponíveis antes de definir e validar a implementação.

## 6. Fora do padrão e premissas

- O pré-agendamento não reserva horário automaticamente.
- O envio de mensagem não significa agendamento confirmado.
- Não há sincronização de agenda ou bloqueio automático de horários no fluxo padrão.
- Não há painel administrativo próprio no padrão.
- O salão fornece e valida seus serviços, horários, contatos, endereço, preços (quando publicados) e políticas operacionais.
- O cliente confirma que possui direitos ou autorização para utilizar as imagens, marcas, depoimentos e avaliações fornecidos.
- O salão é responsável por responder às solicitações e confirmar os horários.
- Custos de domínio, serviços de terceiros, hospedagem especial e ferramentas pagas devem ser explicitados na proposta conforme o caso.

## 7. Personalização controlada

Personalizáveis no padrão:
- Cores, tipografia e direção visual.
- Nome, logotipo e identidade do salão.
- Textos institucionais.
- Os oito serviços destacados, categorias e descrições.
- Imagens autorizadas.
- Contatos, localização e horários.
- Preferências de campos do pré-agendamento dentro do fluxo padrão.

Mudanças estruturais, integrações e regras de negócio adicionais devem ser estimadas separadamente.

## 8. Informações necessárias do cliente

A lista inicial de onboarding está em `client-onboarding.md`. Solicitar informações em etapas e por meio assíncrono sempre que possível, evitando briefings excessivos.

## 9. Critérios de aceite

Consultar `acceptance-criteria.md`. A entrega deve respeitar o escopo aprovado e os dados validados pelo cliente.

## 10. O que ainda precisa ser validado

Esta especificação deriva de uma implementação real e deve ser validada em novas entregas:
- Quais oito serviços são mais representativos por salão.
- Como obter e aprovar as imagens com menor esforço.
- Campos mais úteis para o pré-agendamento sem aumentar atrito.
- Processo de coleta de conteúdo e aprovação.
- Tempo real de produção e suporte.
- Necessidade de diferentes variantes por porte ou tipo de salão.

## 11. Referência de implementação

Fulviane's é uma referência técnica de projeto entregue, não um template para copiar integralmente. O código está em repositório independente. A documentação técnica e os padrões reutilizáveis devem ser abstraídos sem dados, identidade ou ativos particulares da cliente.
