/* ===== v126: QR কোড বানানো (নিজস্ব ছোট এনকোডার, বাইরের লাইব্রেরি/নেটওয়ার্ক লাগে না; বাইট মোড, ECC M, ভার্সন ১–১০) ===== */
var QRE=[10,16,26,18,24,16,18,22,22,26],QRB=[1,1,1,2,2,4,4,4,5,5];
function qrMul(x,y){var z=0;for(var i=7;i>=0;i--){z=(z<<1)^((z>>>7)*0x11D);z^=((y>>>i)&1)*x}return z&255}
function qrRaw(v){var r=(16*v+128)*v+64;if(v>=2){var n=Math.floor(v/7)+2;r-=(25*n-10)*n-55;if(v>=7)r-=36}return r>>3<<3}
function qrRS(d){var r=[],i,j,root=1;for(i=0;i<d-1;i++)r.push(0);r.push(1);for(i=0;i<d;i++){for(j=0;j<d;j++){r[j]=qrMul(r[j],root);if(j+1<d)r[j]^=r[j+1]}root=qrMul(root,2)}return r}
function qrRem(data,div){var r=div.map(function(){return 0});data.forEach(function(b){var f=b^r.shift();r.push(0);div.forEach(function(c,i){r[i]^=qrMul(c,f)})});return r}
function qrMake(text){
  var u=unescape(encodeURIComponent(text)),bytes=[],i,j,v,cap;for(i=0;i<u.length;i++)bytes.push(u.charCodeAt(i));
  for(v=1;v<=10;v++){cap=(qrRaw(v)>>3)-QRE[v-1]*QRB[v-1];if(4+(v<10?8:16)+bytes.length*8<=cap*8)break}
  if(v>10)return null;
  var bits=[];function put(x,n){for(var k=n-1;k>=0;k--)bits.push((x>>>k)&1)}
  put(4,4);put(bytes.length,v<10?8:16);bytes.forEach(function(b){put(b,8)});
  var tot=cap*8;put(0,Math.min(4,tot-bits.length));while(bits.length%8)bits.push(0);
  for(var pad=0xEC;bits.length<tot;pad^=0xEC^0x11)put(pad,8);
  var data=[];for(i=0;i<bits.length;i+=8){var b=0;for(j=0;j<8;j++)b=(b<<1)|bits[i+j];data.push(b)}
  var nb=QRB[v-1],el=QRE[v-1],rc=qrRaw(v)>>3,ns=nb-rc%nb,sl=Math.floor(rc/nb),div=qrRS(el),blocks=[],k=0;
  for(i=0;i<nb;i++){var d=data.slice(k,k+sl-el+(i<ns?0:1));k+=d.length;var e=qrRem(d,div);if(i<ns)d.push(0);blocks.push(d.concat(e))}
  var all=[];for(i=0;i<blocks[0].length;i++)blocks.forEach(function(bl,jj){if(i!==sl-el||jj>=ns)all.push(bl[i])});
  var n=v*4+17,M=[],F=[];for(i=0;i<n;i++){M.push(new Array(n).fill(false));F.push(new Array(n).fill(false))}
  function sf(x,y,c){M[y][x]=c;F[y][x]=true}
  for(i=0;i<n;i++){sf(6,i,i%2===0);sf(i,6,i%2===0)}
  function fin(x,y){for(var dy=-4;dy<=4;dy++)for(var dx=-4;dx<=4;dx++){var ds=Math.max(Math.abs(dx),Math.abs(dy)),xx=x+dx,yy=y+dy;if(xx>=0&&xx<n&&yy>=0&&yy<n)sf(xx,yy,ds!==2&&ds!==4)}}
  fin(3,3);fin(n-4,3);fin(3,n-4);
  var ap=[];if(v>1){var na=Math.floor(v/7)+2,st=Math.ceil((v*4+4)/(na*2-2))*2;ap=[6];for(var ps=n-7;ap.length<na;ps-=st)ap.splice(1,0,ps);
    for(i=0;i<na;i++)for(j=0;j<na;j++){if((i===0&&j===0)||(i===0&&j===na-1)||(i===na-1&&j===0))continue;for(var dy=-2;dy<=2;dy++)for(var dx=-2;dx<=2;dx++)sf(ap[i]+dx,ap[j]+dy,Math.max(Math.abs(dx),Math.abs(dy))!==1)}}
  function fmt(mask){var dt=(0<<3)|mask,r=dt;for(var q=0;q<10;q++)r=(r<<1)^((r>>>9)*0x537);var bt=((dt<<10)|r)^0x5412;function g(q){return((bt>>>q)&1)!==0}
    for(var q=0;q<=5;q++)sf(8,q,g(q));sf(8,7,g(6));sf(8,8,g(7));sf(7,8,g(8));for(q=9;q<15;q++)sf(14-q,8,g(q));
    for(q=0;q<8;q++)sf(n-1-q,8,g(q));for(q=8;q<15;q++)sf(8,n-15+q,g(q));sf(8,n-8,true)}
  fmt(0);
  if(v>=7){var r2=v;for(i=0;i<12;i++)r2=(r2<<1)^((r2>>>11)*0x1F25);var vb=(v<<12)|r2;for(i=0;i<18;i++){var c=((vb>>>i)&1)!==0,a=n-11+i%3,b2=Math.floor(i/3);sf(a,b2,c);sf(b2,a,c)}}
  i=0;for(var right=n-1;right>=1;right-=2){if(right===6)right=5;for(var vert=0;vert<n;vert++)for(j=0;j<2;j++){var x=right-j,up=((right+1)&2)===0,y=up?n-1-vert:vert;if(!F[y][x]&&i<all.length*8){M[y][x]=((all[i>>>3]>>>(7-(i&7)))&1)!==0;i++}}}
  function mk(mask,y,x){switch(mask){case 0:return(x+y)%2===0;case 1:return y%2===0;case 2:return x%3===0;case 3:return(x+y)%3===0;case 4:return(Math.floor(x/3)+Math.floor(y/2))%2===0;case 5:return x*y%2+x*y%3===0;case 6:return(x*y%2+x*y%3)%2===0;default:return((x+y)%2+x*y%3)%2===0}}
  function app(mask){for(var y=0;y<n;y++)for(var x=0;x<n;x++)if(!F[y][x]&&mk(mask,y,x))M[y][x]=!M[y][x]}
  function pen(){var p=0,y,x,run,col;for(y=0;y<n;y++){run=1;for(x=1;x<n;x++){if(M[y][x]===M[y][x-1]){run++;if(run===5)p+=3;else if(run>5)p++}else run=1}}
    for(x=0;x<n;x++){run=1;for(y=1;y<n;y++){if(M[y][x]===M[y-1][x]){run++;if(run===5)p+=3;else if(run>5)p++}else run=1}}
    for(y=0;y<n-1;y++)for(x=0;x<n-1;x++){col=M[y][x];if(col===M[y][x+1]&&col===M[y+1][x]&&col===M[y+1][x+1])p+=3}return p}
  var best=0,bp=1e9;for(var m=0;m<8;m++){app(m);fmt(m);var pp=pen();if(pp<bp){bp=pp;best=m}app(m)}
  app(best);fmt(best);return M}
function qrSvg(text,px){var M=qrMake(text);if(!M)return"";var n=M.length,q=4,d="";for(var y=0;y<n;y++)for(var x=0;x<n;x++)if(M[y][x])d+="M"+(x+q)+" "+(y+q)+"h1v1h-1z";
  return'<svg class="qrs" viewBox="0 0 '+(n+q*2)+' '+(n+q*2)+'" width="'+px+'" height="'+px+'" shape-rendering="crispEdges" role="img" aria-label="QR"><rect width="100%" height="100%" fill="#fff"/><path d="'+d+'" fill="#000"/></svg>'}
