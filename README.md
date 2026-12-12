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
- **Checkout oficial**: todos os botões de compra abrem `https://pay.cakto.com.br/eta6rkz_1453373`.
- **Bônus de Natal para compradores**: substitui a antiga lista de lançamento. Pede nome, contato, código do pedido e declaração de compra, preparando uma solicitação pendente de validação pelo atendimento.
- **WhatsApp para atendimento**: botão no cabeçalho, no rodapé, no cadastro de compradores e no chat. O número configurado é **(81) 99509-7461**.
- **Máquina de conversão**: compra pelo hero, box do produto, popup de saída e CTA fixa no celular, com FAQ e atendimento do Noel.
- **Sem simular pagamento ou elegibilidade**: o pagamento acontece na Cakto. O site não confirma compra nem entrega de PDFs automaticamente e não trata o cadastro como participação confirmada no sorteio.

## Configurar atendimento e leads

Tudo fica em `src/lib/store-config.ts`:

| Campo            | Para que serve                                                                                                                                                                |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `whatsappNumber` | Número da loja com DDI e DDD, somente dígitos. Já configurado com `5581995097461` — (81) 99509-7461. Ativa o atendimento e o envio da solicitação de validação pelo WhatsApp. |
| `checkoutUrl`    | Checkout oficial da Cakto usado em todos os botões de compra.                                                                                                                 |
| `leadWebhookUrl` | Opcional. Endpoint que recebe um `POST` JSON com os dados da lead. Serve para Make, Zapier, Google Apps Script, CRM ou API própria.                                           |

**Onde os leads ficam?** Eles são salvos no `localStorage` do navegador (chave `vila-magica:leads:v1`) com score de 0 a 10 e temperatura e, ao concluir, o visitante pode enviar tudo para o WhatsApp da loja com um toque. O WhatsApp não permite envio automático sem a ação da pessoa, então o botão faz o handoff já com nome, família, prazo e score. Para receber também por automação, preencha `leadWebhookUrl`.

**E o bônus de Natal?** A solicitação usa a chave separada `vila-magica:christmas-bonus:v1` e fica sempre como `pending_validation`. O cliente precisa enviar a mensagem preparada pelo WhatsApp para a equipe conferir o pedido e o pagamento. Não há integração de confirmação com a Cakto, lista global de participantes ou sorteio automático. Contatos antigos não são convertidos em compradores.

**Antes de ativar o sorteio:** definir prêmio/bônus, regulamento, condições, data e autorizações aplicáveis; validar a compra por meio confiável. A página deixa a ação como “em preparação” até essas definições. Os bônus que já acompanham o kit são independentes dessa ação.
