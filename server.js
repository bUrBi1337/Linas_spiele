// Farbenzauber – kleiner Server ohne Abhängigkeiten.
// Liefert die App aus ./docs aus und speichert gemeinsame Bilder in ./data.
const http=require('http'),fs=require('fs'),path=require('path'),crypto=require('crypto');
const PORT=process.env.PORT||8080,ROOT=path.join(__dirname,'docs'),DATA=process.env.DATA_DIR||path.join(__dirname,'data');
fs.mkdirSync(DATA,{recursive:true});
const TYPES={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.png':'image/png','.json':'application/json','.webmanifest':'application/manifest+json','.svg':'image/svg+xml'};
const send=(res,code,body,type='application/json')=>{res.writeHead(code,{'Content-Type':type,'Cache-Control':'no-store'});res.end(body)};
const okId=id=>/^[a-z0-9]{8,32}$/.test(id);
http.createServer((req,res)=>{
  const url=new URL(req.url,'http://x'),p=decodeURIComponent(url.pathname);
  if(p==='/api/bilder'&&req.method==='GET'){
    const list=fs.readdirSync(DATA).filter(f=>f.endsWith('.jpg')).map(f=>({id:f.slice(0,-4),t:fs.statSync(path.join(DATA,f)).mtimeMs})).sort((a,b)=>b.t-a.t);
    return send(res,200,JSON.stringify(list));
  }
  if(p==='/api/bilder'&&req.method==='POST'){
    let body='';req.on('data',c=>{body+=c;if(body.length>8e6)req.destroy()});
    req.on('end',()=>{try{const {data}=JSON.parse(body);const m=/^data:image\/jpeg;base64,(.+)$/.exec(data||'');if(!m)return send(res,400,'{"error":"bad image"}');
      const id=Date.now().toString(36)+crypto.randomBytes(4).toString('hex');fs.writeFileSync(path.join(DATA,id+'.jpg'),Buffer.from(m[1],'base64'));send(res,201,JSON.stringify({id}))}
      catch(e){send(res,400,'{"error":"bad request"}')}});
    return;
  }
  const mm=/^\/api\/bilder\/([^/]+)$/.exec(p);
  if(mm){const id=mm[1];if(!okId(id))return send(res,404,'{}');const f=path.join(DATA,id+'.jpg');
    if(req.method==='DELETE'){try{fs.unlinkSync(f)}catch(e){}return send(res,204,'')}
    return fs.readFile(f,(e,b)=>e?send(res,404,'{}'):send(res,200,b,'image/jpeg'));}
  let f=path.normalize(path.join(ROOT,p==='/'?'index.html':p));
  if(!f.startsWith(ROOT))return send(res,403,'');
  fs.readFile(f,(e,b)=>e?send(res,404,'Nicht gefunden','text/plain'):send(res,200,b,TYPES[path.extname(f)]||'application/octet-stream'));
}).listen(PORT,()=>console.log('Farbenzauber läuft auf Port '+PORT));
