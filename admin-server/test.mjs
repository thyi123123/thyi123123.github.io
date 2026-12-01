import assert from "node:assert/strict";
import { once } from "node:events";
import { spawn } from "node:child_process";
import { setTimeout as wait } from "node:timers/promises";
const origin="http://127.0.0.1:39287";
const server=spawn(process.execPath,["--input-type=module","-e",`
  globalThis.fetch=async(u,opt)=>{console.log(JSON.parse(opt.body).text);return {ok:true}};
  await import(${JSON.stringify(new URL("./server.mjs",import.meta.url).href)});
`],{env:{...process.env,PORT:"39287",OWNER_EMAIL:"a@example.test",DB_PATH:":memory:",ADMIN_ORIGIN:origin,ADMIN_EMAILS:"a@example.test,b@example.test",MAIL_FROM:"test@example.test",RESEND_API_KEY:"mock"}});
let mail="";
server.stdout.on("data",s=>mail+=s);
const post=(path,data,headers={})=>fetch(origin+path,{method:"POST",redirect:"manual",headers:{Origin:origin,...headers},body:new URLSearchParams(data)});
try {
  for(let i=0;i<40;i++){try{await fetch(origin);break}catch{await wait(50)}}
  assert.match(await (await fetch(origin)).text(),/Admin sign-in/);
  assert.equal((await post("/inquiry",{email:"x@example.test",message:"sample inquiry"},{Origin:"https://thyi123123.github.io"})).status,200);
  assert.doesNotMatch(await (await fetch(origin)).text(),/sample inquiry/);
  await post("/code",{email:"outsider@example.test"});
  assert.equal(mail,"");
  await post("/code",{email:"b@example.test"});
  assert.equal(mail,"");
  await post("/code",{email:"a@example.test"});
  for(let i=0;i<20&&!mail;i++)await wait(25);
  const code=mail.match(/code is (\d{6})/)[1];
  const signed=await post("/verify",{email:"a@example.test",code});
  assert.equal(signed.status,303);
  const cookie=signed.headers.get("set-cookie").split(";")[0];
  const inbox=await (await fetch(origin,{headers:{Cookie:cookie}})).text();
  assert.match(inbox,/sample inquiry/);
  assert.match(inbox,/Inactive/);
  assert.equal((await post("/member-access",{active:"1"})).status,403);
  assert.equal((await post("/member-access",{active:"1"},{Cookie:cookie})).status,303);
  mail="";
  await post("/code",{email:"b@example.test"});
  for(let i=0;i<20&&!mail;i++)await wait(25);
  const second=await post("/verify",{email:"b@example.test",code:mail.match(/code is (\d{6})/)[1]});
  const memberCookie=second.headers.get("set-cookie").split(";")[0];
  assert.equal((await post("/member-access",{active:"0"},{Cookie:memberCookie})).status,403);
  assert.equal((await post("/member-access",{active:"0"},{Cookie:cookie})).status,303);
  assert.doesNotMatch(await (await fetch(origin,{headers:{Cookie:memberCookie}})).text(),/sample inquiry/);
  assert.match(inbox,/Manage or remove photos/);
  assert.equal((await post("/verify",{email:"a@example.test",code})).status,403);
  await post("/logout",{},{Cookie:cookie});
  assert.doesNotMatch(await (await fetch(origin,{headers:{Cookie:cookie}})).text(),/sample inquiry/);
  console.log("PASS: private inbox, allowlist, one-time login, gallery links and logout (mock email).");
} finally {server.kill();await once(server,"exit")}
