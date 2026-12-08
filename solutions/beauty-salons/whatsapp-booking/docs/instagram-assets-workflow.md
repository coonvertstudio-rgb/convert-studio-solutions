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

## Fluxo recomendado para leads interessados

1. Registrar o perfil do Instagram e os links dos posts relevantes no cadastro do lead.
2. Na conversa de autorização da prévia, explicar que podemos usar algumas imagens públicas do próprio salão apenas para preparar a demonstração privada.
3. Obter confirmação expressa antes de copiar ou armazenar os arquivos.
4. Selecionar até oito imagens que representem serviços diferentes, evitando repetições.
5. Registrar para cada arquivo: URL original do post, data da autorização, descrição/serviço, nome do arquivo local e status.
6. Baixar e otimizar as imagens por um processo controlado, fora do fluxo de anexos do ChatGPT.
7. Armazenar cópias no diretório de assets do projeto da prévia, sem hotlink de URLs temporárias do CDN.
8. Após a decisão comercial, confirmar a autorização para uso no site final e manter apenas os ativos aprovados.

Se a autorização for apenas para uma prévia privada, não publicar as imagens em domínio público nem reutilizá-las em outro cliente.

## O que pode ser automatizado agora

- Grade padrão de oito cards.
- Configuração de caminhos de imagem e textos alternativos.
- Verificação de oito slots, títulos e alt text.
- Organização dos arquivos locais por cliente.
- Otimização e geração de variantes responsivas, quando a ferramenta de build for definida.

## Limite da API oficial do Instagram

A API oficial do Instagram é orientada a contas profissionais que autorizam o aplicativo e concedem permissões. Ela não deve ser tratada como um mecanismo de importação irrestrita de fotos de qualquer perfil de lead. A documentação da Meta descreve o acesso a contas e ativos pertencentes ao negócio ou a clientes que concederam acesso.

Para uma integração oficial futura, o salão precisaria conectar/autorizAR sua conta profissional e conceder as permissões necessárias. Isso exige criar e configurar um aplicativo Meta, implementar OAuth, armazenar tokens com segurança e avaliar permissões/revisão aplicáveis.

Referências:
- Meta — Instagram Accounts / Business assets: https://developers.facebook.com/docs/business-management-apis/business-asset-management/guides/instagram-accounts
- Meta — Instagram API collection: https://www.postman.com/meta/instagram/documentation/6yqw8pt/instagram-api

## Não implementar

- Scraping de páginas privadas ou conteúdo atrás de login.
- Bypass de autenticação, limites ou controles do Instagram.
- Hotlink de URLs temporárias do CDN como solução permanente.
- Reutilização de fotos sem autorização.
- Envio de imagens de um lead para outro cliente.
