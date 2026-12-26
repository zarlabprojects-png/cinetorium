// src/ থেকে assets/ বানায় (esbuild দিয়ে মিনিফাই)।  চালান: node tools/build.js
// শুধু src/js/*.js (ভাগ করা মডিউল) ও src/app.src.css সম্পাদনা করুন; assets/app.js ও assets/app.css হাতে বদলাবেন না।
const path=require("path"),root=path.join(__dirname,"..");let es;
for(const m of ["esbuild","/opt/npm-tools/node_modules/esbuild"]){try{es=require(m);break}catch(e){}}
if(!es){console.log("esbuild পাওয়া যায়নি: npm i -D esbuild");process.exit(2)}
require("fs").writeFileSync(root+"/dist/assets/app.js",es.transformSync(require("./bundle-src.js")(),{minify:true,charset:"utf8",target:"es2019",legalComments:"none"}).code);
es.buildSync({entryPoints:[root+"/src/app.src.css"],outfile:root+"/dist/assets/app.css",minify:true,charset:"utf8",logLevel:"warning"});
console.log("assets/app.js ও assets/app.css বানানো হয়েছে");
