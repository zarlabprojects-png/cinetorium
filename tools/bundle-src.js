// src/js/*.js কে নাম-ক্রমে জোড়া দিয়ে একটাই IIFE-র কোড বানায় (build ও check দুজনেই ব্যবহার করে)
const fs=require("fs"),path=require("path"),d=path.join(__dirname,"..","src","js");
module.exports=()=>fs.readdirSync(d).filter(f=>/\.js$/.test(f)).sort().map(f=>fs.readFileSync(path.join(d,f),"utf8")).join("\n");
