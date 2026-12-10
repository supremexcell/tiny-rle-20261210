import f from"node:fs"
let e=process.env,I=e.MAKEFUN_INPUT_DIR||"/input",O=e.MAKEFUN_OUTPUT_DIR||"/output"
try{f.mkdirSync(O)}catch{}
f.readdirSync(I).map(n=>f.writeFileSync(O+"/"+n.slice(0,-2)+"out",(""+f.readFileSync(I+"/"+n)).replace(/\d+\n|(.)\1*/g,(m,c)=>c&&m.length+c||"")))
