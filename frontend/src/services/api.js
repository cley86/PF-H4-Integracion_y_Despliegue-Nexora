import axios from 'axios';import {mock} from './mock';
export const isMock=import.meta.env.DEV&&import.meta.env.VITE_USE_MOCK==='true';
const baseURL=import.meta.env.VITE_API_URL||'https://nexora-api-0jno.onrender.com/api';
if(import.meta.env.PROD&&(!import.meta.env.VITE_API_URL||!baseURL.startsWith('https://')))throw new Error('Configura VITE_API_URL HTTPS antes de desplegar');
const client=axios.create({baseURL,timeout:90000});let token=null;
client.interceptors.request.use(config=>{if(token)config.headers.Authorization=`Bearer ${token}`;return config});
const req=async(method,url,data)=>{try{return (await client.request({method,url,data})).data}catch(e){throw new Error(e.response?.data?.message||e.message)}};
const real={register:d=>req('post','/users',d),async login(d){const r=await req('post','/login',d);token=r.token;return r},logout(){token=null},profile:()=>req('get','/users/me'),updateProfile:d=>req('patch','/users/me',d),list:()=>req('get','/posts'),detail:id=>req('get',`/posts/${id}`),create:d=>req('post','/posts',d),update:(id,d)=>req('put',`/posts/${id}`,d),remove:id=>req('delete',`/posts/${id}`),mine:()=>req('get','/users/me/posts'),categories:()=>req('get','/categories'),favorites:()=>req('get','/favorites'),addFavorite:post_id=>req('post','/favorites',{post_id}),removeFavorite:id=>req('delete',`/favorites/${id}`)};
export const api=isMock?mock:real;
