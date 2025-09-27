// prize picking - you can tweak probabilities
const PRIZES = [
  { id:'DOCINHO', label:'Docinho grátis', p:0.50 },
  { id:'COXINHA', label:'Coxinha grátis', p:0.30 },
  { id:'REFRI',   label:'Refrigerante 300ml', p:0.15 },
  { id:'OFF10',  label:'10% OFF em tortas', p:0.05 }
];

function pickPrize(clientScore){
  // simple hook: better odds if player performed well in the catcher game
  if(clientScore && clientScore.game==='catcher' && clientScore.score>=5){
    return { id:'COXINHA', label:'Coxinha grátis', p:1 };
  }
  const r = Math.random(); let acc=0;
  for(const p of PRIZES){ acc+=p.p; if(r<=acc) return p; }
  return PRIZES[0];
}

module.exports = { pickPrize, PRIZES };
