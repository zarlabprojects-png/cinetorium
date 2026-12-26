// sw.js-এর ক্যাশ ভার্সন (cinetorium-vN) এক বাড়ায়।  চালান: node tools/bump-sw.js
const fs=require("fs"),p=__dirname+"/../dist/sw.js";let s=fs.readFileSync(p,"utf8");
s=s.replace(/cinetorium-v(\d+)/,(m,n)=>"cinetorium-v"+(+n+1));fs.writeFileSync(p,s);
console.log(s.match(/cinetorium-v\d+/)[0]);
