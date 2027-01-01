# Ligar os pedidos de reserva e o calendário

Guia para o Jorge. Sem estes passos o site funciona, mas o formulário responde que não está
configurado (a página mostra WhatsApp e email) e o calendário não mostra datas ocupadas.

Os nomes dos menus são os de janeiro de 2027 e podem mudar.

## 1. Antes de começar

- O domínio `quintabemboa.com` tem de usar o DNS da Cloudflare.
- O Worker `quintabemboa` já tem de estar publicado, ou não há onde guardar os secrets.

## 2. Custos

| O quê | Plano Workers Free | Workers Paid |
|---|---|---|
| Email para si (endereço verificado) | grátis | grátis |
| Resposta automática ao hóspede | não é possível | 3000 emails/mês incluídos, depois 0,35 USD por 1000 |

O Workers Paid tem uma mensalidade (cerca de 5 USD; confirmar no painel). Fontes:
[preços do Email Service](https://developers.cloudflare.com/email-service/platform/pricing/) e
[limites](https://developers.cloudflare.com/email-service/platform/limits/).
O Email Sending ainda está em beta.

Pode começar no plano grátis (só recebe os pedidos) e ligar a resposta automática mais tarde.

## 3. Email

1. **Ativar o domínio para envio.** Painel Cloudflare > Compute > Email Service > Email Sending >
   *Onboard Domain* > `quintabemboa.com`. A Cloudflare cria os registos DNS (SPF, DKIM e, se não
   existir, um DMARC `p=reject`). Se já envia email `@quintabemboa.com` por outro serviço, confirme
   primeiro que esse serviço tem SPF/DKIM corretos, para os emails não serem rejeitados.
2. **Verificar o endereço que recebe os pedidos.** Compute > Email Service > Email Routing >
   Destination Addresses > juntar o endereço (ex.: `quintabemboa1@gmail.com`). Abra o email que
   chega e carregue em *Verify email address*. Isto não mexe nos registos MX do domínio.
3. **Guardar os secrets** (na pasta do projeto; cada comando pede o valor):

   ```sh
   npx wrangler secret put OWNER_EMAIL   # o endereço verificado no passo 2
   npx wrangler secret put MAIL_FROM     # ex.: reservas@quintabemboa.com
   ```

   Em alternativa, no painel: Workers & Pages > quintabemboa > Settings > Variables and Secrets,
   sempre com o tipo **Secret**.

   `MAIL_FROM` só envia. Se um hóspede escrever para esse endereço, não recebe nada, a menos que
   crie um encaminhamento (Email Routing), o que muda os registos MX do domínio. As respostas aos
   emails do site vão para o hóspede (no seu email) ou para si (na resposta automática).

4. **Testar:** faça um pedido no site com datas livres e confirme que chega (veja também o spam).
   "Responder" deve escrever ao hóspede.

### Resposta automática (opcional, exige Workers Paid)

Diz ao hóspede que o pedido chegou e que **não é uma confirmação**.

```sh
npx wrangler secret put AUTOREPLY        # escrever 1
npx wrangler secret put PUBLIC_REPLY_TO  # opcional: para onde o hóspede responde
npx wrangler secret put REPLY_TIME_PT    # opcional, ex.: 48 horas
npx wrangler secret put REPLY_TIME_EN    # opcional, ex.: 48 hours
```

Sem `PUBLIC_REPLY_TO`, o hóspede vê o `OWNER_EMAIL`. Sem prazos, o texto diz "assim que possível".
Para a desligar: `npx wrangler secret delete AUTOREPLY`.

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
- O site não guarda os pedidos: só os envia por email, e não escreve dados pessoais nos registos.
  Apague no email os pedidos sem reserva ao fim do prazo indicado na política de privacidade.

## 6. Experimentar no computador

Copie `.dev.vars.example` para `.dev.vars` e preencha. Com `npm run dev`, os emails **não** são
enviados: o Wrangler mostra-os no terminal.
