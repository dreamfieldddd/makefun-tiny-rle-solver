import f from"fs"
let n=f.readdirSync("/input").find(x=>x.endsWith(".in"))
f.mkdirSync("/output",{recursive:!0})
f.writeFileSync("/output/"+n.slice(0,-3)+".out",(f.readFileSync("/input/"+n)+"").match(/[A-Z]+/g).map(v=>v.replace(/(.)\1*/g,m=>m.length+m[0])).join("\n")+"\n")
