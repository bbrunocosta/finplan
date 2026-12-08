import Dexie from 'dexie';import {defineStore} from 'pinia';import type {Data} from './domain';
const db=new Dexie('finplan');db.version(1).stores({settings:'id'});
export const useFinance=defineStore('finance',{state:()=>({data:{entries:[],balance:0,dark:false} as Data}),actions:{async load(){const row=await db.table('settings').get('main');if(row)this.data=row.data},async save(){await db.table('settings').put({id:'main',data:JSON.parse(JSON.stringify(this.data))})}}});
