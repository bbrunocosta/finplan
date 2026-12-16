import {createClient} from 'https://esm.sh/@supabase/supabase-js@2.49.0';
const origin='https://finplan-teal.vercel.app';
const headers={'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Headers':'authorization, x-client-info, apikey, content-type','Access-Control-Allow-Methods':'POST, OPTIONS','Content-Type':'application/json'};
const reply=(body:unknown,status=200)=>new Response(JSON.stringify(body),{status,headers});
Deno.serve(async(req)=>{
 if(req.method==='OPTIONS')return new Response(null,{headers});
 if(req.method!=='POST')return reply({error:'Method not allowed'},405);
 try{
 const auth=req.headers.get('Authorization');if(!auth)return reply({error:'Unauthorized'},401);
 const client=createClient(Deno.env.get('SUPABASE_URL')!,Deno.env.get('SUPABASE_ANON_KEY')!,{global:{headers:{Authorization:auth}}});
 const {data:user,error:authError}=await client.auth.getUser();if(authError||!user.user)return reply({error:'Unauthorized'},401);
 const {workspace,email:rawEmail}=await req.json();if(typeof workspace!=='string'||typeof rawEmail!=='string')return reply({error:'Invalid request'},400);
 const email=rawEmail.trim().toLowerCase();if(email.length>254||! /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return reply({error:'E-mail inválido'},400);
 const {data:pending,error}=await client.rpc('manage_workspace_people',{w:workspace,action:'list',target:''});
 if(error||!Array.isArray(pending)||!pending.includes(email))return reply({error:'Convite pendente não encontrado ou acesso negado'},403);
 const {data:board,error:boardError}=await client.from('workspaces').select('name').eq('id',workspace).single();
 if(boardError||!board)return reply({error:'Espaço financeiro não encontrado'},404);
 const key=Deno.env.get('RESEND_API_KEY');if(!key)return reply({error:'Serviço de e-mail não configurado'},503);
 const escape=(s:string)=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]||c));
 const name=escape(String(board.name));
 const html=`<!doctype html><html lang="pt-BR"><body style="margin:0;background:#f4f6f3;font-family:Inter,Arial,sans-serif;color:#18312a"><table role="presentation" width="100%" cellspacing="0" cellpadding="0"><tr><td align="center" style="padding:32px 12px"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:540px;background:#fff;border:1px solid #e0e6e1;border-radius:13px"><tr><td style="background:#142b25;color:#fff;padding:24px 28px;font-size:26px;font-weight:800;border-radius:13px 13px 0 0">Finplan</td></tr><tr><td style="padding:28px"><p style="font-size:11px;letter-spacing:2px;color:#64756d;font-weight:bold">ESPAÇO COMPARTILHADO</p><h1 style="font-size:26px">Você recebeu um convite!</h1><p style="font-size:16px;line-height:1.6">Você foi convidado para participar de um espaço financeiro no Finplan.</p><p style="background:#e7f3eb;padding:16px;border-radius:8px;font-weight:bold">${name}</p><p style="line-height:1.6">Entre ou crie uma conta com o mesmo endereço que recebeu este e-mail para acessar o espaço.</p><p style="margin:28px 0"><a href="${origin}" style="display:inline-block;background:#176747;color:#fff;padding:14px 22px;border-radius:8px;text-decoration:none;font-weight:bold">Acessar Finplan</a></p><p style="font-size:13px;color:#64756d">Se não esperava este convite, você pode ignorar este e-mail.</p></td></tr><tr><td style="border-top:1px solid #e0e6e1;padding:20px 28px;color:#64756d;font-size:12px">Finplan · Seu dinheiro, seu futuro.</td></tr></table></td></tr></table></body></html>`;
 const response=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},body:JSON.stringify({from:'Finplan <convites@mail.finplan.nodrp.com>',to:[email],subject:'Você recebeu um convite para o Finplan',html,text:'Você foi convidado para o espaço '+board.name+'. Entre ou crie uma conta com este e-mail em '+origin})});
 if(!response.ok){console.error('Resend status',response.status);return reply({error:'Não foi possível enviar o e-mail. Tente reenviar.'},502);}
 return reply({ok:true});
 }catch{return reply({error:'Falha no envio do convite'},500)}
});
