# O domínio vagalock.com.br

Desde 08/12/2026 o site vai ao ar por uma rotina do GitHub (`.github/workflows/pages.yml`). Ela pega só a pasta `site/` e a coloca na raiz do endereço. O domínio está na conta da Hostinger do Victor.

O endereço principal é **www.vagalock.com.br**, o que está impresso na peça. Quem digitar vagalock.com.br, sem www, cai nele sozinho.

## 1. No GitHub (uma vez)

1. Abra github.com/victordaciw/vaga-lock → **Settings** → **Pages**.
2. Em *Build and deployment* → *Source*, escolha **GitHub Actions**.
3. Na aba **Actions**, abra **Publicar o site** e clique em **Run workflow**. Daqui em diante, todo envio para a `main` publica sozinho.
4. Volte em **Settings** → **Pages** → *Custom domain*, escreva `www.vagalock.com.br` e clique em **Save**.

## 2. Na Hostinger (registros de DNS)

hPanel → **Domínios** → vagalock.com.br → **DNS / Nameservers**.

- **Confira os nameservers.** Os da Hostinger são `ns1.dns-parking.com` e `ns2.dns-parking.com`. Se aparecerem outros, os registros abaixo vão no lugar para onde eles apontam.
- **Apague** só:
  - o registro **A** com nome **@**;
  - o **CNAME** com nome **www**;
  - um **AAAA** com nome **@**, se houver.
- **Não apague** MX, TXT nem os CNAME de e-mail (`autodiscover`, `autoconfig`), se existirem. Eles cuidam do e-mail do domínio.
- **Crie** estes cinco:

| Tipo | Nome | Aponta para | TTL |
|---|---|---|---|
| A | @ | 185.199.108.153 | 3600 |
| A | @ | 185.199.109.153 | 3600 |
| A | @ | 185.199.110.153 | 3600 |
| A | @ | 185.199.111.153 | 3600 |
| CNAME | www | victordaciw.github.io | 3600 |

Opcional, para quem acessa por IPv6: quatro registros **AAAA** com nome **@**, um para cada endereço:

- `2606:50c0:8000::153`
- `2606:50c0:8001::153`
- `2606:50c0:8002::153`
- `2606:50c0:8003::153`

Os quatro números do registro A e o `victordaciw.github.io` do CNAME são os do GitHub Pages. Eles valem para qualquer site publicado lá.

## 3. Esperar e ligar o HTTPS

- A mudança de DNS leva de minutos a algumas horas para valer; em alguns casos, até 24 h.
- Em **Settings** → **Pages**, quando aparecer *DNS check successful*, marque **Enforce HTTPS**. O certificado do cadeado pode levar até uma hora para sair. Antes disso, a opção fica cinza.

## Extra recomendado: verificar o domínio na conta

Nas configurações da **conta** do GitHub (não do repositório) → **Pages** → **Add a domain** → `vagalock.com.br`. O GitHub mostra um registro TXT para criar na Hostinger. Com isso, nenhuma outra conta do GitHub consegue usar o domínio, nem se um dia o site sair do ar.

## O que já está pronto no repositório

- `site/index.html` diz que o endereço oficial é `https://www.vagalock.com.br/`. Ele também traz a prévia do link para o WhatsApp e as redes, com a imagem `site/img/compartilhar.jpg`, de 1200 × 630.
- O endereço antigo `.../site/` leva para a raiz.
- O endereço do GitHub (victordaciw.github.io/vaga-lock/) passa a levar para o domínio assim que o *Custom domain* for salvo.
- O servidor da loja (`worker/wrangler.toml`) já aceita pedidos vindos do domínio e devolve o cliente para `https://www.vagalock.com.br/` depois do pagamento.
