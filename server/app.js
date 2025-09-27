const express = require('express');
const cors = require('cors');
const path = require('path');
const { pickPrize } = require('./prize');
const { genCode } = require('./coupons');

const app = express();
app.use(cors());
app.use(express.json());

// serve front files
app.use(express.static(path.join(__dirname, '..', 'public')));

// in-memory DB (replace with Supabase in prod)
const DB = { coupons: new Map() };

app.post('/api/prize', (req,res)=>{
  const { loja, mesa, clientScore } = req.body || {};
  const p = pickPrize(clientScore);
  const code = genCode();
  const expiresAt = Date.now() + 7*24*3600*1000;
  DB.coupons.set(code, { code, prize:p.id, label:p.label, used:false, loja, mesa, createdAt:Date.now(), expiresAt });
  return res.json({ coupon:code, label:p.label, expiresAt, rules:'Uso único. Válido por 7 dias. Apresente no caixa. Promo não cumulativa.' });
});

app.post('/api/redeem', (req,res)=>{
  const { code } = req.body || {};
  const row = DB.coupons.get(code);
  if(!row) return res.status(404).json({error:'Cupom inválido'});
  if(row.used) return res.status(409).json({error:'Cupom já utilizado'});
  if(Date.now()>row.expiresAt) return res.status(410).json({error:'Cupom vencido'});
  row.used = true; DB.coupons.set(code,row);
  return res.json({ ok:true, prize: row.label });
});

// fallback to SPA
app.get('*', (_,res)=>res.sendFile(path.join(__dirname,'..','public','index.html')));

const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=>console.log('Doce Paladar Prêmios on :' + PORT));
