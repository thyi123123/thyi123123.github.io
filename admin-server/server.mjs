import http from "node:http";
import { DatabaseSync } from "node:sqlite";
import { createHash, randomBytes, randomInt, timingSafeEqual } from "node:crypto";

const env = process.env;
const admins = (env.ADMIN_EMAILS || "").toLowerCase().split(",").map(x => x.trim()).filter(Boolean);
if (admins.length !== 2 || !env.RESEND_API_KEY || !env.MAIL_FROM || !env.ADMIN_ORIGIN || !env.DB_PATH) throw Error("Incomplete private server configuration");
const owner = (env.OWNER_EMAIL || "").trim().toLowerCase();
if (!admins.includes(owner) || new Set(admins).size !== 2) throw Error("Set OWNER_EMAIL to the designated owner in ADMIN_EMAILS");
const member = admins.find(email => email !== owner);
const db = new DatabaseSync(env.DB_PATH);
db.exec("CREATE TABLE IF NOT EXISTS inbox(id INTEGER PRIMARY KEY, received TEXT NOT NULL, details TEXT NOT NULL); CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY, expires INTEGER NOT NULL);");
db.exec("CREATE TABLE IF NOT EXISTS member_access(email TEXT PRIMARY KEY, active INTEGER NOT NULL DEFAULT 0)");
if (!db.prepare("PRAGMA table_info(sessions)").all().some(c => c.name === "email")) db.exec("ALTER TABLE sessions ADD COLUMN email TEXT");
db.prepare("INSERT OR IGNORE INTO member_access(email) VALUES(?)").run(member);
const active = email => email === owner || (email === member && db.prepare("SELECT active FROM member_access WHERE email=?").get(member).active === 1);
const pending = new Map(), limits = new Map();
const hash = s => createHash("sha256").update(s).digest("hex");
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const repo = "https://github.com/thyi123123/thyi123123.github.io";
function allow(k, max, ttl) {
  const now = Date.now();
  for (const [key,x] of limits) if (x.until <= now) limits.delete(key);
  let entry = limits.get(k);
  if (!entry) limits.set(k,entry={n:0,until:now+ttl});
  return ++entry.n <= max;
}
function page(title, body) {
  return '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>IR Metals | '+title+'</title><style>body{font:1rem/1.6 system-ui;color:#192d32;margin:3rem auto;padding:0 1rem;max-width:64rem}article{border-top:1px solid #aaa;padding:1rem 0}input,button{font:inherit;padding:.5rem}dd{white-space:pre-wrap;overflow-wrap:anywhere}nav a{margin-right:1rem}</style><main><small>IR Metals / Back office</small><h1>'+title+'</h1>'+body+'</main></html>';
}
const login = '<form method="post" action="/code"><label>Admin email <input required type="email" name="email" autocomplete="email"></label> <button>Email a code</button></form>';
const fields = ["name","company","email","phone","material","quantity","message"];
http.createServer(async(req,res)=>{
  const send=(status,body)=>{res.writeHead(status,{"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store","X-Content-Type-Options":"nosniff","Content-Security-Policy":"default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'"});res.end(body)};
  try {
    const path=new URL(req.url,"http://localhost").pathname, post=req.method==="POST";
    if (!post && req.method!=="GET") return send(405,"Method not allowed");
    if(post && req.headers.origin !== (path==="/inquiry" ? "https://thyi123123.github.io" : env.ADMIN_ORIGIN)) return send(403,"Origin not allowed");
    let raw="";
    if(post){for await(const chunk of req){raw+=chunk;if(Buffer.byteLength(raw)>32000)return send(413,"Message too large")}}
    const form=new URLSearchParams(raw), email=(form.get("email")||"").trim().toLowerCase();
    const now=Date.now(), key=hash((req.headers.cookie||"").match(/(?:^|; )ir_session=([a-f0-9]{64})(?:;|$)/)?.[1]||"");
    db.prepare("DELETE FROM sessions WHERE expires <= ?").run(now);
    const identity=db.prepare("SELECT email FROM sessions WHERE token=?").get(key)?.email;
    const signed=active(identity);
    if(path==="/member-access" && post){
      if(identity!==owner)return send(403,"Owner access required");
      const value=form.get("active");
      if(!["0","1"].includes(value))return send(400,"Invalid status");
      db.prepare("UPDATE member_access SET active=? WHERE email=?").run(Number(value),member);
      if(value==="0"){
        pending.delete(member);
        db.prepare("DELETE FROM sessions WHERE email=?").run(member);
      }
      res.writeHead(303,{Location:"/"});return res.end();
    }
    if(path==="/inquiry" && post){
      if(!allow("inbox",100,3600000))return send(429,"Please try again later.");
      if(!/^\S+@\S+\.\S+$/.test(email)||!form.get("message")?.trim())return send(400,"Email and message required");
      db.prepare("INSERT INTO inbox(received,details) VALUES(?,?)").run(new Date().toISOString(),JSON.stringify(Object.fromEntries(fields.map(k=>[k,form.get(k)||""]))));
      return send(200,page("Inquiry received",'<a href="https://thyi123123.github.io/">Return to IR Metals</a>'));
    }
    if(path==="/code"&&post){
      if(active(email)&&allow("send:"+email,3,900000)){
        const code=String(randomInt(100000,1000000));
        pending.set(email,{digest:hash(code),until:now+600000,tries:0});
        const result=await fetch("https://api.resend.com/emails",{method:"POST",headers:{Authorization:"Bearer "+env.RESEND_API_KEY,"Content-Type":"application/json"},body:JSON.stringify({from:env.MAIL_FROM,to:[email],subject:"IR Metals admin sign-in",text:"Your one-time code is "+code+". It expires in 10 minutes."})});
        if(!result.ok){pending.delete(email);throw Error("Delivery failed")}
      }
      return send(200,page("Enter your code",'<form method="post" action="/verify"><input type="hidden" name="email" value="'+esc(email)+'"><label>Email code <input required name="code" inputmode="numeric" autocomplete="one-time-code" maxlength="6"></label> <button>Sign in</button></form>'));
    }
    if(path==="/verify"&&post){
      const challenge=pending.get(email);
      if(!active(email) || !challenge || challenge.until<=now || ++challenge.tries>5 || !timingSafeEqual(Buffer.from(challenge.digest),Buffer.from(hash(form.get("code")||""))))return send(403,page("Code not accepted",login));
      pending.delete(email);
      const token=randomBytes(32).toString("hex");
      db.prepare("INSERT INTO sessions(token,expires,email) VALUES(?,?,?)").run(hash(token),now+3600000,email);
      res.setHeader("Set-Cookie","ir_session="+token+"; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=3600");
      res.writeHead(303,{Location:"/"});return res.end();
    }
    if(path==="/logout"&&post){db.prepare("DELETE FROM sessions WHERE token=?").run(key);res.setHeader("Set-Cookie","ir_session=; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=0");res.writeHead(303,{Location:"/"});return res.end()}
    if(path!=="/"||post)return send(404,"Not found");
    if(!signed)return send(200,page("Admin sign-in",login));
    const rows=db.prepare("SELECT received,details FROM inbox ORDER BY id DESC LIMIT 100").all();
    const enabled=active(member);
    const controls=identity===owner ? '<section><h2>Admin access</h2><p>'+esc(member)+' &middot; '+(enabled?'Active':'Inactive')+'</p><form method="post" action="/member-access"><input type="hidden" name="active" value="'+(enabled?'0':'1')+'"><button>'+(enabled?'Deactivate':'Activate')+' admin</button></form></section>' : '';
    return send(200,page("Inbox",'<nav><a href="'+repo+'/upload/main/gallery">Add photos</a><a href="'+repo+'/tree/main/gallery">Manage or remove photos</a></nav><form method="post" action="/logout"><button>Sign out</button></form>'+controls+ (rows.map(r=>'<article><h2>site</h2><time>'+esc(r.received)+'</time><dl>'+Object.entries(JSON.parse(r.details)).map(([k,v])=>'<dt>'+esc(k)+'</dt><dd>'+esc(v)+'</dd>').join("")+'</dl></article>').join("")||"<p>No inquiries yet.</p>")));
  }catch{return send(503,"Service unavailable. Please try again later.")}
}).listen(Number(env.PORT||3000));
