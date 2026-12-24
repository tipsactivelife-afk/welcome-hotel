const http=require('http'),fs=require('fs'),path=require('path'),crypto=require('crypto');
try{process.loadEnvFile()}catch{}
const {ADMIN_PASSWORD:PASS,SMTP_USER,SMTP_PASS,PORT=3000,MAIL_TO='welcomehotel002@gmail.com'}=process.env;
if(!PASS){console.error('Set ADMIN_PASSWORD in .env');process.exit(1)}
const DB='data.json';if(!fs.existsSync(DB))fs.copyFileSync('seed.json',DB);
const db=JSON.parse(fs.readFileSync(DB)),save=()=>{fs.writeFileSync(DB+'.tmp',JSON.stringify(db,null,1));fs.renameSync(DB+'.tmp',DB)};
const mail=SMTP_USER&&SMTP_PASS?require('nodemailer').createTransport({service:'gmail',auth:{user:SMTP_USER,pass:SMTP_PASS}}):null;
const tokens=new Set(),hits={};
const limit=(k,max)=>{const t=Date.now();hits[k]=(hits[k]||[]).filter(x=>t-x<6e5);return hits[k].push(t)>max};
const body=(req,max=2e4)=>new Promise((ok,no)=>{let d='';req.on('data',c=>{d+=c;if(d.length>max){no(Error('Too large'));req.destroy()}});req.on('end',()=>{try{ok(JSON.parse(d||'{}'))}catch(e){no(e)}})});
const clean=v=>typeof v==='string'?v.replace(/[<>]/g,'').replace(/'/g,'’').replace(/"/g,'”').replace(/[`\\]/g,''):Array.isArray(v)?v.map(clean):v&&typeof v==='object'?Object.fromEntries(Object.entries(v).map(([k,x])=>[k,clean(x)])):v;
const types={'.html':'text/html; charset=utf-8','.jpg':'image/jpeg','.png':'image/png','.webp':'image/webp'};
http.createServer(async(req,res)=>{
 const send=(code,v,type='application/json')=>{res.writeHead(code,{'Content-Type':type,'Cache-Control':'no-store'});res.end(type==='application/json'?JSON.stringify(v):v)};
 try{
  const url=req.url.split('?')[0],ip=req.socket.remoteAddress,m=req.method;
  if(url==='/data.js'){const {bookings,...pub}=db;return send(200,'window.DATA='+JSON.stringify(pub),'text/javascript')}
  if(url==='/api/book'&&m==='POST'){
   if(limit('b'+ip,20))return send(429,{error:'Too many requests. Please call us.'});
   const i=await body(req),b={};
   for(const k of ['kind','name','phone','email','room','checkin','checkout','guests','notes'])b[k]=String(i[k]||'').slice(0,500);
   if(b.kind==='newsletter'?!/^\S+@\S+\.\S+$/.test(b.email):!b.name.trim()||b.phone.replace(/\D/g,'').length<10)return send(400,{error:'Please check your name, phone or email.'});
   if(b.checkin&&b.checkout&&b.checkout<=b.checkin)return send(400,{error:'Check-out must be after check-in.'});
   Object.assign(b,{ref:'WH'+crypto.randomBytes(3).toString('hex').toUpperCase(),status:'Pending',at:new Date().toISOString(),emailed:false});
   db.bookings.unshift(b);save();
   if(mail)try{await mail.sendMail({from:SMTP_USER,to:MAIL_TO,replyTo:b.email||undefined,subject:`New ${b.kind} inquiry ${b.ref}`,text:Object.entries(b).filter(([k,v])=>v&&k!=='emailed').map(([k,v])=>k+': '+v).join('\n')});b.emailed=true;save()}catch(e){console.error('Mail failed:',e.message)}
   return send(200,{ref:b.ref,emailed:b.emailed,to:MAIL_TO});
  }
  if(url==='/api/login'&&m==='POST'){
   if(limit('l'+ip,10))return send(429,{error:'Too many attempts. Wait 10 minutes.'});
   if((await body(req)).password!==PASS)return send(401,{error:'Wrong password'});
   const t=crypto.randomBytes(24).toString('hex');tokens.add(t);return send(200,{token:t});
  }
  if(url.startsWith('/api/')){
   if(!tokens.has(req.headers.authorization))return send(401,{error:'Please log in'});
   if(url==='/api/data'&&m==='GET')return send(200,db);
   if(url==='/api/data'&&m==='PUT'){const {key,value}=await body(req,1e6);if(!Object.hasOwn(db,key))return send(400,{error:'Unknown section'});db[key]=clean(value);save();return send(200,{ok:1})}
   if(url==='/api/upload'&&m==='POST'){const x=/^data:image\/(jpeg|png|webp);base64,(.+)$/.exec((await body(req,6e6)).data||'');if(!x)return send(400,{error:'Use a JPG, PNG or WebP under 4 MB'});const f=`up-${Date.now()}.${x[1].replace('jpeg','jpg')}`;fs.writeFileSync(f,Buffer.from(x[2],'base64'));return send(200,{url:'/'+f})}
   return send(404,{error:'Not found'});
  }
  const name=url==='/'?'index.html':url==='/admin'?'admin.html':url.slice(1),file=path.resolve(name);
  if(!/^([\w-]+\.(jpg|png|webp)|index\.html|admin\.html)$/.test(name)||!fs.existsSync(file)||!fs.statSync(file).isFile())return send(404,'Not found','text/plain');
  send(200,fs.readFileSync(file),types[path.extname(file)]||'application/octet-stream');
 }catch(e){console.error(e.message);if(!res.headersSent)send(400,{error:'Bad request'})}
}).listen(PORT,()=>console.log(`Site http://localhost:${PORT}  Admin /admin  Mail: ${mail?'SMTP':'FormSubmit fallback'}`));
