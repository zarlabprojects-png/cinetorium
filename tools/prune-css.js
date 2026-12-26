// একই সিলেক্টর পরে আবার লিখে আগেরটা ওভাররাইড করলে, আগের মৃত প্রপার্টি মুছে দেয়। চালান: node tools/prune-css.js
const fs=require("fs"),p=__dirname+"/../src/app.src.css";let css=fs.readFileSync(p,"utf8");
function blockEnd(s,i){let d=0,q=null;for(;i<s.length;i++){const c=s[i];if(q){if(c==="\\")i++;else if(c===q)q=null;continue}
 if(c==='"'||c==="'"){q=c;continue}if(c==="/"&&s[i+1]==="*"){i=s.indexOf("*/",i+2)+1;continue}if(c==="{")d++;else if(c==="}"){d--;if(!d)return i}}return -1}
function splitDecl(b){const o=[];let d=0,q=null,cur="";for(let i=0;i<b.length;i++){const c=b[i];if(q){cur+=c;if(c==="\\"){cur+=b[++i]}else if(c===q)q=null;continue}
 if(c==='"'||c==="'"){q=c;cur+=c;continue}if(c==="("){d++}else if(c===")"){d--}
 if(c===";"&&!d){o.push(cur);cur=""}else cur+=c}if(cur.trim())o.push(cur);return o}
const RISKY=/dvh|svh|lvh|dvw|env\(|color-mix|clamp\(|min\(|max\(|oklch|lab\(|:has|-webkit-|-moz-|-ms-|image-set|backdrop|subgrid|@container/;
const rules=[];// {ctx,sel,bs,be,decls}
function scan(s,off,ctx){let i=0;while(i<s.length){while(i<s.length&&/\s/.test(s[i]))i++;if(i>=s.length)break;
 if(s.startsWith("/*",i)){i=s.indexOf("*/",i)+2;continue}
 const o=s.indexOf("{",i);if(o<0)break;const e=blockEnd(s,o);const pre=s.slice(i,o).trim();
 if(pre[0]==="@"){if(/^@(media|supports)/.test(pre))scan(s.slice(o+1,e),off+o+1,ctx+"|"+pre.replace(/\s+/g," "))}
 else rules.push({ctx,sel:pre.replace(/\s+/g," "),bs:off+o+1,be:off+e,decls:splitDecl(s.slice(o+1,e))});
 i=e+1}}
scan(css,0,"");
const groups=new Map();rules.forEach(r=>{const k=r.ctx+"§"+r.sel;(groups.get(k)||groups.set(k,[]).get(k)).push(r)});
const prop=d=>{const m=d.match(/^\s*(?:\/\*.*?\*\/\s*)*([-\w]+)\s*:/s);return m&&m[1]};
const imp=d=>/!important/.test(d);
let removed=0;const edits=[];
groups.forEach(g=>{if(g.length<2)return;
 g.forEach((r,ri)=>{const keep=r.decls.filter(d=>{const n=prop(d);if(!n)return true;
  for(let j=ri+1;j<g.length;j++){const l=g[j].decls.find(x=>prop(x)===n);
   if(l&&!RISKY.test(l)&&!RISKY.test(d)&&(imp(l)||!imp(d)))return false}return true});
  if(keep.length!==r.decls.length){removed+=r.decls.length-keep.length;r.newDecls=keep;edits.push(r)}})});
edits.sort((a,b)=>b.bs-a.bs).forEach(r=>{const body=r.newDecls.map(x=>x.trim()).filter(Boolean).join(";");
 css=css.slice(0,r.bs)+(body?body+";":"")+css.slice(r.be)});
// ফাঁকা রুল মুছুন
css=css.replace(/(^|\})\s*[^{}@\/][^{}]*\{\s*\}/g,"$1");
fs.writeFileSync(p,css);console.log("মুছেছে: "+removed+" টি ওভাররাইড-করা প্রপার্টি, ফাইল "+Buffer.byteLength(css)+" বাইট");
