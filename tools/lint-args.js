// lint-args.js · finds calls that pass more arguments than the function
// accepts (the 8 Dec todayStr(back) bug). Usage: node lint-args.js file.js ...
const fs=require('fs'),acorn=require('acorn'),walk=require('acorn-walk');
let bad=0;
for(const f of process.argv.slice(2)){
  let src=fs.readFileSync(f,'utf8');
  if(f.endsWith('.html')){ src=[...src.matchAll(/<script(?![^>]*src=)[^>]*>([\s\S]*?)<\/script>/g)].map(m=>m[1]).join('\n;\n'); }
  let ast; try{ ast=acorn.parse(src,{ecmaVersion:2022,locations:true}); }catch(e){ console.log(f+': parse error '+e.message); bad++; continue; }
  const defs={};
  const note=(name,fn)=>{ if(!name) return; const usesArgs=/\barguments\b/.test(src.slice(fn.start,fn.end)); const rest=fn.params.some(p=>p.type==='RestElement');
    (defs[name]=defs[name]||[]).push({n:fn.params.length,ok:rest||usesArgs}); };
  walk.simple(ast,{
    FunctionDeclaration(n){ note(n.id&&n.id.name,n); },
    VariableDeclarator(n){ if(n.init&&/Function/.test(n.init.type)&&n.id.type==='Identifier') note(n.id.name,n.init); },
    AssignmentExpression(n){ if(/Function/.test(n.right.type)&&n.left.type==='Identifier') note(n.left.name,n.right); }
  });
  walk.simple(ast,{ CallExpression(n){
    if(n.callee.type!=='Identifier') return; const d=defs[n.callee.name]; if(!d||d.length!==1||d[0].ok) return;
    if(n.arguments.some(a=>a.type==='SpreadElement')) return;
    if(n.arguments.length>d[0].n){ bad++; console.log(f+':'+n.loc.start.line+'  '+n.callee.name+'() takes '+d[0].n+', called with '+n.arguments.length+'  '+src.slice(n.start,Math.min(n.end,n.start+90)).replace(/\s+/g,' ')); }
  }});
}
console.log(bad?('\n'+bad+' to look at'):'clean'); process.exit(bad?1:0);
