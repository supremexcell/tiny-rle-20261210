s=require("fs")
r=process.env.MAKEFUN_INPUT_DIR??"/input"
d=process.env.MAKEFUN_OUTPUT_DIR??"/output"
s.mkdirSync(d,{recursive:!0})
s.readdirSync(r).map(n=>s.writeFileSync(d+"/"+n.slice(0,-2)+"out",(s.readFileSync(r+"/"+n)+"").replace(/\d+\n/,"").replace(/(.)\1*/g,s=>s.length+s[0])))