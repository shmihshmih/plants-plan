// Bundle the local garden guide into one portable HTML file.
const fs = require('node:fs')
const path = require('node:path')
const read = (file, encoding = 'utf8') => fs.readFileSync(path.join(__dirname, 'src', file), encoding)
const scripts = ['veg.js', 'fruit.js', 'guide.js', 'greens.js', 'planting.js', 'flowers.js', 'allergy.js', 'nursery.js', 'stock.js', 'expansion.js', 'app.js'].map(file => read(file)).join(';\n')
let html = read('index.html')
  .replace('<link rel="stylesheet" href="style.css">', () => '<style>' + read('style.css') + '</style>')
  .replace(/<script defer src="([^"]+)"><\/script>/g, '')
  .replace('</body>', () => '<script>' + scripts + '</script></body>')
for (const name of ['garden.png', 'plants.png', 'flowers.png', 'nursery.png', 'expansion.png', 'stock.png']) {
  html = html.replace(name, 'data:image/png;base64,' + read(name, null).toString('base64'))
}
fs.writeFileSync(path.join(__dirname, 'index.html'), html)

// Reuse the illustrations and captions for a single landscape A4 sheet.
const planting = require('./src/planting.js')
const sheet = `<!doctype html><html lang="ru"><meta charset="utf-8">
<title>Мята и листовой салат · Схемы посадки</title>
<style>
@page{size:A4 landscape;margin:9mm}
*{box-sizing:border-box;print-color-adjust:exact}
body{color:#193f31;font:15px/1.35 "Segoe UI",Arial,sans-serif;max-width:1260px;margin:auto}
header,section{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
header{align-items:center;text-align:center;background:#e6f0e2;padding:8px;font-weight:600;border-radius:10px}
h1{font: bold 26px Georgia;margin:0 0 10px}
h2{font: bold 22px Georgia;margin:10px 0 4px}
figure{margin:0;border:1px solid #d5ded7;border-radius:10px;overflow:hidden}
svg{display:block;width:100%;background:#f6f8ef;font:600 17px 'Segoe UI',sans-serif}
figcaption{padding:7px 10px}
@media print{body{font-size:10pt}svg{height:51mm}h2{font-size:15pt}h1{font-size:18pt}}
</style><h1>Мои 6 соток · Ленинградская область</h1>
<header><span>В горшке</span><span>В земле · разрез</span><span>На грядке · вид сверху</span></header>
${['Мята · саженец после заморозков, конец мая — июнь','Листовой салат · посев в мае — июне и в начале августа'].map((name,i)=>
  '<h2>'+name+'</h2><section>'+[0,1,2].map(n=>'<figure>'+planting.figure(i===0,n).replaceAll('earth','earth'+i+n).replaceAll('clay','clay'+i+n)+'</figure>').join('')+'</section>').join('')}
</html>`
fs.writeFileSync(path.join(__dirname, 'planting.html'), sheet)
