# Vila Mágica de Natal

VILA MAGICA DE NATAL - SERÁ UM SITE QUE VAI TRAZER A UNIÃO NO NATAL, O ENCANTANDO, SERÁ VENDIDO , PDF DIGITAL NATALITNO COMO VC VER NO ANEXO, ENT EU KERO UMA LOJA PERFEITA, TOPO, CARROSEL ANIMADO COM IMAGENS PASSANDO, ATENDENTE NATALINO, UMA LEAD PAGE QUE VAI GERAR MILHARES DE VENDAS, E VAI TER ESSES PRODUTOS SENDO VENDIDOS NA LOJA, COLOCA TBM MOSTRANDO PESSOAS COMENTANDO PODE SER FAKE MS N PRECISA DIZER QUE É FAKE PONHE COMENTARIOS IMPORTANTE QUE FAÇA A PESSOA LER E DIZER EU PRECISO COMPRAR PARA MEU FILHO MEUS ENTIADOS MEUS PRIMOS, ETC. PRECISAMOS MONTR UMA LOJA INCRIVEL . CRIE PARA NÓS ALGO BONITO, KERO NEVE CAINDO, EFEITO BONITO E SUAVE.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/d3b25935-9dba-4c7a-924f-008670732fce).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## O que a Vila já faz por você

- **Abertura em vídeo**: o hero abre com um filme de Natal de 10s, mostra o botão “Pular abertura”, capa enquanto carrega e volta suavemente para o carrossel de imagens.
- **Imagens locais**: as fotos e a folha de personagens agora ficam no próprio projeto, então funcionam na Vercel, no Lovable e no seu computador — sem depender do proxy de assets.
- **Neve em camadas**: flocos com profundidade, brilho e balanço suave, sem interceptar cliques. A neve continua caindo (mais devagar) mesmo com “reduzir movimento” ativo.
- **Noel, consultor natalino**: chat que qualifica a família, monta um plano de Natal personalizado e classifica a lead como quente, morna ou fria.
- **Super oferta visível**: de R$ 29,99 por R$ 12,99 no hero, box do produto, popup, modal, CTA fixa e respostas do Noel. Os valores ficam centralizados em `src/lib/product-content.ts`.
- **Checkout seguro**: todos os botões de compra abrem `https://pay.cakto.com.br/eta6rkz_1453373`, sem exibir o nome da plataforma na loja.
- **Bônus de Natal para compradores**: substitui a antiga lista de lançamento. Pede nome, contato, código do pedido e declaração de compra, preparando uma solicitação pendente de validação pelo atendimento.
- **Grupo de Natal no WhatsApp**: cabeçalho, rodapé, cadastro de compradores e chat usam `https://chat.whatsapp.com/JjjcBL4iSPPFpWlp1ivEHh`, sem divulgar número individual. Dados do pedido não são enviados ao grupo.
- **Máquina de conversão**: compra pelo hero, box do produto, popup de saída e CTA fixa no celular, com FAQ e atendimento do Noel.
- **Sem simular pagamento ou elegibilidade**: o pagamento acontece na Cakto. O site não confirma compra nem entrega de PDFs automaticamente e não trata o cadastro como participação confirmada no sorteio.

## Configurar atendimento e leads

Tudo fica em `src/lib/store-config.ts`:

| Campo              | Para que serve                                                                                                                      |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------------------- |
| `whatsappGroupUrl` | Convite oficial do grupo de Natal. Não usa número individual nem parâmetros com dados do cliente.                                   |
| `checkoutUrl`      | Checkout seguro usado em todos os botões de compra.                                                                                 |
| `leadWebhookUrl`   | Opcional. Endpoint que recebe um `POST` JSON com os dados da lead. Serve para Make, Zapier, Google Apps Script, CRM ou API própria. |

**Onde os leads ficam?** Eles são salvos no `localStorage` do navegador (chave `vila-magica:leads:v1`) com score de 0 a 10 e temperatura. O botão do WhatsApp abre somente o convite do grupo, sem transmitir nome, contato, plano ou score. Para receber contatos por automação, preencha `leadWebhookUrl`.

**E o bônus de Natal?** A solicitação usa a chave separada `vila-magica:christmas-bonus:v1` e fica sempre como `pending_validation`. O cliente entra no grupo e procura a administração em particular para conferir pedido e pagamento. Pode copiar os dados para a conversa privada, mas nada é publicado no grupo automaticamente. Não há integração de confirmação com a Cakto, lista global de participantes ou sorteio automático. Contatos antigos não são convertidos em compradores.

**Antes de ativar o sorteio:** definir prêmio/bônus, regulamento, condições, data e autorizações aplicáveis; validar a compra por meio confiável. A página deixa a ação como “em preparação” até essas definições. Os bônus que já acompanham o kit são independentes dessa ação.
