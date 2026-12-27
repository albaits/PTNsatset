// B.g = pendaftar kampus itu dianggap sekian lebih kuat
// Uji: kalau semua pendaftar dihitung, rata-rata peluangnya harus mendekati keketatan prodi, dan nilai lebih tinggi tidak boleh menurunkan peluang
const s=require('fs').readFileSync(__dirname+'/index.html','utf8'),ambil=(a,b)=>s.slice(s.indexOf(a),s.indexOf(b));
const {peluang,BOBOT,UMUM}=new Function(ambil('function inv(p)','const zs=')+require('fs').readFileSync(__dirname+'/data.js','utf8').match(/const RERATA=.*/)[0]+ambil('const BOBOT=','function rapor()')+'return{peluang,BOBOT,UMUM}')();
const g=()=>Math.sqrt(-2*Math.log(1-Math.random()))*Math.cos(2*Math.PI*Math.random()),pil=(L)=>L[Math.floor(Math.random()*L.length)];
for(const [n,B] of Object.entries({ITS:BOBOT.ITS,ITB:BOBOT.ITB,UMUM}))for(const k of [3,8,20]){let t=0;const N=60000;
for(let i=0;i<N;i++){const u=g()*.77+(B.g||0),c=()=>u+g()*.64,z=[(c()+c())/2,c(),c(),pil([-.2,-.2,-.2,-.2,-.2,-.2,-.2,-.2,-.2,-.2,-.2,-.2,-.2,.4,.4,.8,.8,1.5,2,3.5])];t+=peluang(k,B,z,[pil([0,0,0,-.4]),pil([-.15,-.15,-.15,.3,.7]),0,pil([0,0,-.3,.1,.4])])}
const m=t/N*100;console.log(n,'keketatan',k+'%','rata-rata model',m.toFixed(1)+'%');console.assert(m>k*.6&&m<k*1.6,'meleset');}
for(const B of [BOBOT.ITS,BOBOT.ITB,UMUM])for(let i=0;i<4;i++){const z=[0,0,0,0],y=[...z];y[i]=1;console.assert(peluang(5,B,y,z)>=peluang(5,B,z,z),'harus naik')}
