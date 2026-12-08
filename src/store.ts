import {defineStore} from 'pinia';
import {supabase} from './supabase';
import type {Data,Entry} from './domain';
export type Workspace={id:string;name:string;owner_id:string;balance:number};
export const useFinance=defineStore('finance',{
 state:()=>({data:{entries:[],balance:0,dark:false} as Data,workspace:'',workspaces:[] as Workspace[]}),
 actions:{
 async list(){const a=await supabase.rpc('accept_invites');if(a.error)throw a.error;const r=await supabase.from('workspaces').select('*').order('name');if(r.error)throw r.error;this.workspaces=r.data as Workspace[];if(!this.workspaces.length){await this.create('Finanças pessoais');return}},
 async create(name:string){const r=await supabase.rpc('create_workspace',{n:name});if(r.error)throw r.error;await this.list();await this.load(r.data)},
 async invite(email:string){const r=await supabase.rpc('invite_member',{w:this.workspace,e:email});if(r.error)throw r.error},
 async load(id?:string){const w=id||this.workspace||this.workspaces[0]?.id;if(!w)return;const [a,b]=await Promise.all([supabase.from('entries').select('data').eq('workspace_id',w),supabase.from('workspaces').select('balance').eq('id',w).single()]);if(a.error)throw a.error;if(b.error)throw b.error;this.workspace=w;this.data={entries:a.data.map(x=>x.data as Entry),balance:Number(b.data.balance),dark:localStorage.getItem('finplan-dark')==='true'}},
 async put(e:Entry){const r=await supabase.from('entries').upsert({workspace_id:this.workspace,id:e.id,data:e});if(r.error)throw r.error;await this.load()},
 async remove(id:string){const r=await supabase.from('entries').delete().eq('workspace_id',this.workspace).eq('id',id);if(r.error)throw r.error;await this.load()},
 async saveBalance(balance:number){const r=await supabase.from('workspaces').update({balance}).eq('id',this.workspace);if(r.error)throw r.error;await this.load()},
 async save(){localStorage.setItem('finplan-dark',String(this.data.dark))},
 async importEntries(d:Data){for(const e of d.entries)await this.put(e);await this.saveBalance(d.balance)},
 clear(){this.workspace='';this.workspaces=[];this.data={entries:[],balance:0,dark:false}}
 }
});
