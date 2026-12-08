# Fluxo de seleção e uso de imagens do Instagram

## Objetivo

Reduzir o trabalho manual de preparar imagens para demonstrações e novos sites, sem depender de anexos enviados ao ChatGPT e sem automatizar acesso não autorizado a contas ou conteúdo.

## Regra de autorização

Uma imagem estar publicamente visível no Instagram não significa, por si só, que a Convert tenha autorização para copiá-la, armazená-la ou republicá-la em um site de demonstração ou produção.

Antes de usar fotos de trabalhos, clientes ou profissionais:
- obter autorização do salão para o uso no projeto;
- confirmar que o salão tem direito de autorizar o uso da imagem;
- quando necessário, confirmar autorização das pessoas retratadas;
- registrar a origem e o status de aprovação;
- respeitar pedidos de remoção.

Não usar fotos de outro salão nem imagens particulares da Fulviane's como substitutas.

## Fluxo para leads interessados

1. Registrar o perfil do Instagram e os links dos posts relevantes no cadastro do lead.
2. Ao obter autorização para a prévia, confirmar se o salão permite usar algumas imagens publicadas no próprio perfil para montar uma demonstração privada.
3. Registrar a autorização e o escopo: prévia privada, site final ou ambos.
4. Montar uma matriz de oito cards antes de selecionar arquivos. Cada card deve corresponder a um serviço ou resultado visual distinto e comprovado no perfil/conteúdo autorizado. A grade pode ter, por exemplo, dois cards de cabelo e dois de estética, desde que cada um mostre procedimentos diferentes (ex.: loiros e alisamento), não apenas ângulos diferentes do mesmo trabalho.
5. Para cada card, verificar correspondência direta entre serviço e foto, nitidez, foco, iluminação, enquadramento, resultado visível, ausência de marcas d'água/capturas de tela e resolução suficiente para o layout.
6. Não preencher oito vagas à força. Se o perfil não mostrar oito serviços distintos com imagens adequadas, registrar os slots sem evidência e usar menos cards na prévia, ou combinar a grade com seções textuais após alinhamento. Nunca inventar serviço nem usar imagem genérica/aleatória como se fosse trabalho do salão.
7. Evitar duplicatas e variações quase idênticas. Duas fotos de cabelo podem entrar, por exemplo, se uma demonstrar loiros e outra alisamento, com correspondência clara entre título e imagem.
8. Registrar para cada arquivo: URL original do post, data da autorização, serviço representado, nome do arquivo local, qualidade aprovada/reprovada e status.
9. Obter os arquivos por um canal autorizado: conexão oficial da conta profissional via Meta, pasta compartilhada pelo salão ou entrega de arquivos autorizada.
10. Otimizar e armazenar os arquivos no diretório local do projeto da prévia, sem hotlink de URLs temporárias do CDN.
11. Após a decisão comercial, confirmar a autorização para uso no site final e manter apenas os ativos aprovados.

A autorização para uma prévia privada não equivale automaticamente à autorização para publicação em produção. Não publicar as imagens em domínio público nem reutilizá-las em outro cliente sem autorização apropriada.

## Como evitar anexos manuais ao ChatGPT

O fluxo desejado é trabalhar com arquivos diretamente no workspace do projeto:
- a origem e a autorização são registradas no manifesto de assets;
- os arquivos autorizados são colocados na pasta local do projeto;
- o código referencia os caminhos locais;
- o processo de build valida se os oito arquivos estão presentes.

Assim, não é necessário anexar oito imagens à conversa. O trabalho com arquivos pode ocorrer no ambiente local/Codex ou por uma pasta compartilhada autorizada.

## Limite da API oficial do Instagram

A API oficial é orientada a contas profissionais e ativos aos quais o aplicativo recebeu autorização e permissões. Ela não deve ser tratada como um mecanismo de importação irrestrita de fotos de qualquer perfil de lead. A documentação da Meta descreve o acesso a contas próprias e a contas de clientes vinculadas ao Business Portfolio.

Para uma integração oficial futura, o salão precisaria conectar ou autorizar sua conta profissional e conceder as permissões necessárias. Isso exige criar e configurar um aplicativo Meta, implementar OAuth, armazenar tokens com segurança e avaliar permissões/revisão aplicáveis.

Para o teste comercial inicial, uma pasta compartilhada pelo salão ou entrega autorizada de arquivos tende a ser mais simples do que desenvolver uma integração Meta completa.

Referências:
- Meta — Instagram Accounts / Business assets: https://developers.facebook.com/docs/business-management-apis/business-asset-management/guides/instagram-accounts
- Meta — Instagram API collection: https://www.postman.com/meta/instagram/documentation/6yqw8pt/instagram-api

## Não implementar

- Scraping de páginas privadas ou conteúdo atrás de login.
- Bypass de autenticação, limites ou controles do Instagram.
- Hotlink de URLs temporárias do CDN como solução permanente.
- Reutilização de fotos sem autorização.
- Envio de imagens de um lead para outro cliente.
