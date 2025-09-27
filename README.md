# Doce Paladar Prêmios

Site com **3 mini-jogos** (Roleta do Sabor, 3 Baús e Coxinha Ninja) + **cupom único** gerado no back-end.

## Estrutura
- `public/` (front-end estático)
- `server/` (Node/Express com APIs `/api/prize` e `/api/redeem`)
- `scripts/` e `qrs/` (geração de QR Codes)
- `package.json`

## Rodar local
```bash
npm install
npm start
# http://localhost:3000
```

## Deploy no Railway
1. Crie repositório no GitHub com esse conteúdo.
2. Railway → New Project → Deploy from GitHub → selecione o repo.
3. Settings → Start Command: `npm start`.
4. Abra a URL pública gerada.

### Domínio
Em Domains no Railway, adicione `jogue.docepaladar.com.br` e crie CNAME apontando para o alvo fornecido pelo Railway.

## Endpoints
- `POST /api/prize` → { coupon, label, expiresAt }
- `POST /api/redeem` → { ok, prize }

## QR Codes
Edite `qrs/config.json` e rode:

```bash
npm run gen:qrs
```
Saída em `qrs/output/` (PNG e SVG).

## Anti-fraude básico
- 1 jogada/dia por aparelho (localStorage).
- Cupom único + validade 7 dias.
- Para produção, use DB (Supabase) e login do caixa.
