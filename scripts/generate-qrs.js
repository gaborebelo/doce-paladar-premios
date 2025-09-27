const fs = require('fs');
const path = require('path');
const QRCode = require('qrcode');

const cfg = JSON.parse(fs.readFileSync(path.join(__dirname,'..','qrs','config.json'),'utf-8'));
const outDir = path.join(__dirname,'..','qrs','output');
fs.mkdirSync(outDir, { recursive: true });

(async()=>{
  for(const loja of cfg.lojas){
    for(let i=1;i<=loja.mesas;i++){
      const mesa = String(i).padStart(2,'0');
      const url = `${cfg.baseUrl}?loja=${encodeURIComponent(loja.slug)}&mesa=${mesa}`;
      const name = `${loja.slug}-mesa-${mesa}`;
      await QRCode.toFile(path.join(outDir, name+'.png'), url, { width: 512 });
      await QRCode.toFile(path.join(outDir, name+'.svg'), url, { type:'svg', width: 512 });
      console.log('Gerado', name);
    }
  }
  console.log('Concluído. Arquivos em', outDir);
})();
