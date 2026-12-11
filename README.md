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

- **Neve em camadas**: flocos com profundidade, brilho e balanço suave, sem interceptar cliques e respeitando `prefers-reduced-motion`.
- **Noel, consultor natalino**: chat que qualifica a família, monta um plano de Natal personalizado, reserva o cupom e classifica a lead como quente, morna ou fria.
- **Lista VIP de lançamento**: formulário com nome, WhatsApp/e-mail e quantidade de crianças, cupom `NATAL15`, cópia do cupom e handoff direto para o WhatsApp da loja.
- **Máquina de conversão**: oferta de lançamento no hero, seção VIP, popup de saída (uma vez por sessão), CTA fixa no celular, prova social ilustrativa e FAQ com dados estruturados para o Google.
- **Sem simular compra**: nenhum botão finge concluir o pagamento ou entregar PDF. A loja continua em pré-lançamento, como manda o `AGENTS.md`.

## Configurar atendimento e leads

Tudo fica em `src/lib/store-config.ts`:

| Campo                        | Para que serve                                                                                                                                                                  |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `whatsappNumber`             | Número da loja com DDI e DDD, somente dígitos. Ex.: `5511999999999`. Ativa o botão “Falar no WhatsApp” no formulário, no popup e no chat — já com os dados da lead na mensagem. |
| `leadWebhookUrl`             | Opcional. Endpoint que recebe um `POST` JSON com os dados da lead. Serve para Make, Zapier, Google Apps Script, CRM ou API própria.                                             |
| `couponCode` / `couponLabel` | Cupom exibido em toda a página e o texto da condição especial.                                                                                                                  |

**Onde os leads ficam?** Eles são salvos no `localStorage` do navegador (chave `vila-magica:leads:v1`) com score de 0 a 10 e temperatura. Para o dono da loja receber os leads de verdade, configure o WhatsApp e/ou o webhook acima. Sem essa configuração, a experiência funciona, mas o contato fica apenas no dispositivo de quem preencheu — e o site avisa isso de forma honesta.
