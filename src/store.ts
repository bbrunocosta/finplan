import {defineStore} from 'pinia';
import {supabase} from './supabase';
import type {Data,Entry} from './domain';
export type Workspace={id:string;name:string;owner_id:string;balance:number};
let loadVersion=0;
export const useFinance=defineStore('finance',{
 state:()=>({data:{entries:[],balance:0,dark:false} as Data,members:[] as {user_id:string;email:string}[],workspace:'',workspaces:[] as Workspace[]}),
 actions:{
 async list(){const a=await supabase.rpc('accept_invites');if(a.error)throw a.error;const r=await supabase.from('workspaces').select('*').order('name');if(r.error)throw r.error;this.workspaces=r.data as Workspace[];if(!this.workspaces.length){await this.create('Finanças pessoais');return}},
 async create(name:string){const r=await supabase.rpc('create_workspace',{n:name});if(r.error)throw r.error;await this.list();await this.load(r.data)},
 async invite(email:string){const r=await supabase.rpc('invite_member',{w:this.workspace,e:email});if(r.error)throw r.error},
 async rename(name:string){const r=await supabase.rpc('rename_workspace',{w:this.workspace,n:name});if(r.error)throw r.error;await this.load()},
 async load(id?:string){const w=id||this.workspace||this.workspaces[0]?.id;if(!w)return;const version=++loadVersion;const [a,b,c]=await Promise.all([supabase.from('entries').select('data').eq('workspace_id',w),supabase.from('workspaces').select('*').eq('id',w).single(),supabase.rpc('list_workspace_members',{w})]);if(a.error)throw a.error;if(b.error)throw b.error;if(c.error)throw c.error;if(version!==loadVersion)return;this.members=c.data;this.workspaces=this.workspaces.map(x=>x.id===w?b.data as Workspace:x);this.workspace=w;this.data={entries:a.data.map(x=>x.data as Entry),balance:Number(b.data.balance),dark:localStorage.getItem('finplan-dark')==='true'}},
 async put(e:Entry){const w=this.workspace;const r=await supabase.from('entries').upsert({workspace_id:w,id:e.id,data:e});if(r.error)throw r.error;if(this.workspace!==w)return;++loadVersion;this.data.entries=[...this.data.entries.filter(x=>x.id!==e.id),e];await this.load(w)},
 async remove(id:string){const r=await supabase.from('entries').delete().eq('workspace_id',this.workspace).eq('id',id);if(r.error)throw r.error;await this.load()},
 async saveBalance(balance:number){const r=await supabase.from('workspaces').update({balance}).eq('id',this.workspace);if(r.error)throw r.error;await this.load()},
 async save(){localStorage.setItem('finplan-dark',String(this.data.dark))},
 async importEntries(d:Data){for(const e of d.entries)await this.put(e);await this.saveBalance(d.balance)},
 clear(){++loadVersion;this.members=[];this.workspace='';this.workspaces=[];this.data={entries:[],balance:0,dark:false}}
 }
});
