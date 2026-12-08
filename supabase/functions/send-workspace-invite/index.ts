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
 const {workspace,email}=await req.json();if(typeof workspace!=='string'||typeof email!=='string')return reply({error:'Invalid request'},400);
 const {data:pending,error}=await client.rpc('manage_workspace_people',{w:workspace,action:'list',target:''});
 if(error||!Array.isArray(pending)||!pending.includes(email))return reply({error:'Convite pendente não encontrado ou acesso negado'},403);
 const {data:board}=await client.from('workspaces').select('name').eq('id',workspace).single();
 const key=Deno.env.get('RESEND_API_KEY'),from=Deno.env.get('INVITE_FROM');if(!key||!from)return reply({error:'Envio de e-mail ainda não configurado'},503);
 const result=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},body:JSON.stringify({from,to:[email],subject:'Convite para o Finplan',text:'Você foi convidado para o quadro '+(board?.name||'Finplan')+'. Acesse '+origin+' e entre ou crie uma conta com este e-mail. Confirme seu endereço para acessar o quadro.'})});
 if(!result.ok)return reply({error:'Não foi possível enviar o e-mail. Verifique a configuração do remetente.'},502);
 return reply({ok:true});
 }catch{return reply({error:'Falha no envio do convite'},500)}
});
