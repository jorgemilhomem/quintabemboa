# Ligar os pedidos de reserva e o calendário

Guia para o Jorge. Sem estes passos o site funciona, mas o formulário responde que não está
configurado (a página mostra WhatsApp e email) e o calendário não mostra datas ocupadas.

Os nomes dos menus são os de janeiro de 2027 e podem mudar.

## 1. Antes de começar

- O domínio `quintabemboa.com` tem de usar o DNS da Cloudflare.
- O Worker `quintabemboa` já tem de estar publicado, ou não há onde guardar os secrets.
- Uma conta no Resend (https://resend.com), que envia os emails do formulário.

## 2. Custos

| O quê | Custo |
|---|---|
| Worker no plano Workers Free | chega para o formulário e para a resposta automática |
| Envio de emails pelo Resend | plano gratuito; confirme os limites e preços em https://resend.com/pricing |

A resposta automática ao hóspede já não exige Workers Paid. Não há mensalidade obrigatória para
estes emails.

## 3. Email

O envio é feito pela API do Resend. O Worker guarda a chave de envio como secret; o endereço
`info@quintabemboa.com` está em `wrangler.jsonc` (não é secret).

1. **Verificar o domínio no Resend.** Resend > *Domains* > *Add Domain* > `quintabemboa.com`.
   O Resend mostra os registos DNS a criar (SPF, DKIM). Crie-os no DNS da Cloudflare (DNS >
   Records) e espere até o estado ser **Verified**.

   Só pode existir **um** registo TXT de SPF no domínio. Se já existir um (começado por
   `v=spf1`), não crie outro: acrescente o `include:` do Resend ao que já existe. Um segundo
   registo SPF faz os emails falharem.

   Se tiver ativado o Email Sending da Cloudflare, deixe de o usar: pode retirar o domínio desse
   serviço depois de o Resend estar verificado.

2. **Criar a chave de envio.** Resend > *API Keys* > *Create API Key*. Em *Permission*, escolha
   **Sending access**; em *Domain*, escolha apenas `quintabemboa.com`. O Resend mostra a chave uma
   única vez: copie-a para um gestor de palavras-passe.

3. **Guardar a chave como secret do Worker** (na pasta do projeto; o comando pede o valor):

   ```sh
   npx wrangler secret put RESEND_API_KEY
   ```

   Em alternativa, no painel: Workers & Pages > quintabemboa > Settings > Variables and Secrets,
   sempre com o tipo **Secret**.

   A chave nunca vai para `wrangler.jsonc`, para `.dev.vars.example` nem para outro ficheiro do
   repositório. Se aparecer num commit, revogue-a no Resend e crie outra.

4. **Endereços.** `OWNER_EMAIL` e `MAIL_FROM` são `info@quintabemboa.com`, definidos em
   `wrangler.jsonc` (secção `vars`). Não é preciso verificar nenhum endereço de destino.
   O `info@` é encaminhado pelo Email Routing da Cloudflare para o Gmail, por isso os pedidos
   chegam à sua caixa de entrada.

   "Responder" a um pedido escreve ao hóspede. A resposta automática aponta para o `info@`, que
   chega ao Gmail.

5. **Testar:** faça um pedido no site com datas livres e confirme que chega ao Gmail (veja também
   o spam).

### Resposta automática (opcional)

Diz ao hóspede que o pedido chegou e que **não é uma confirmação**. Não exige Workers Paid.

```sh
npx wrangler secret put AUTOREPLY        # escrever 1
npx wrangler secret put PUBLIC_REPLY_TO  # opcional: para onde o hóspede responde
npx wrangler secret put REPLY_TIME_PT    # opcional, ex.: 48 horas
npx wrangler secret put REPLY_TIME_EN    # opcional, ex.: 48 hours
```

Sem `PUBLIC_REPLY_TO`, o hóspede vê o `info@quintabemboa.com`. Sem prazos, o texto diz "assim que
possível". Para a desligar: `npx wrangler secret delete AUTOREPLY`.

## 4. Calendário (iCal)

Copie o link de **exportação** de cada plataforma:

- **Airbnb:** Calendário do anúncio > Disponibilidade > Ligar calendários > *Exportar calendário*.
- **Booking.com (extranet):** Tarifas e disponibilidade > Sincronizar calendários > exportar o
  calendário.
- **Vrbo:** Calendário > Importar/Exportar > *Exportar calendário*.

Os links começam por `https://`. **São segredos**: quem os tiver vê as suas ocupações. Não os envie
por mensagem nem os ponha em ficheiros do repositório.

Guarde todos num só secret, separados por espaços:

```sh
npx wrangler secret put ICAL_URLS
```

Para confirmar, abra `https://quintabemboa.com/api/availability`: deve mostrar
`"configured":true,"complete":true` e só datas. `"complete":false` quer dizer que um dos links
falhou (link errado ou plataforma em baixo).

### O que convém saber

- O site **lê** os calendários, não os escreve. Quando confirmar uma reserva direta, bloqueie as
  datas numa das plataformas e confirme que as outras importam esse calendário.
- Há atraso: o site atualiza de 15 em 15 minutos e as plataformas demoram horas a sincronizar entre
  si. Confirme sempre a disponibilidade antes de aceitar um pedido.
- Se um calendário falhar, o pedido é aceite na mesma e o email avisa que a verificação ficou
  incompleta.

## 5. Proteção e dados

- O formulário tem campo-armadilha, validação e limite de pedidos por endereço IP
  (`ratelimits` em `wrangler.jsonc`). O limite é aproximado. Se aparecer spam, o passo seguinte é o
  Cloudflare Turnstile.
- O site não guarda os pedidos: só os envia por email (através do Resend), e não escreve dados
  pessoais nos registos. Apague no email os pedidos sem reserva ao fim do prazo indicado na
  política de privacidade.

## 6. Experimentar no computador

Copie `.dev.vars.example` para `.dev.vars` e preencha `RESEND_API_KEY` (e `ICAL_URLS`, se quiser).
Com `npm run dev` e uma chave real em `.dev.vars`, os emails **são enviados** de verdade: use um
endereço seu no formulário de teste, para não incomodar ninguém.
