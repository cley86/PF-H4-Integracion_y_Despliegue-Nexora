export const categories=['Computación','Celulares','Gaming','Audio','Accesorios','Fotografía','Smartwatch','Componentes','Otros'].map((name,i)=>({id:i+1,name}));
const now=()=>new Date().toISOString();
const demo={id:1,name:'Usuario Demo',email:'demo@example.com',avatar_url:null,contact_consent:false,created_at:now()};
const seller={...demo,id:2,name:'Alex Tecnología',email:'alex@example.com',contact_consent:true};
let users=[demo,seller], passwords=new Map([[1,'Demo12345']]), session=null, uid=3, pid=7, fid=1;
let posts=[['Laptop Pro 14',650,1,1],['Audífonos Wireless',85,4,2],['Teclado mecánico',75,5,2],['Smartphone 128 GB',320,2,2],['Monitor 27 pulgadas',180,1,1],['Control inalámbrico',45,3,2]].map(([title,price,category_id,user_id],i)=>({id:i+1,title,price,category_id,user_id,description:`${title} en excelente estado. Consulta disponibilidad con el vendedor.`,condition:i%2?'nuevo':'usado',image_url:`/products/${i+1}.svg`,created_at:now()}));
let favorites=[];
const fail=(message)=>{throw new Error(message)};const me=()=>users.find(u=>u.id===session)||fail('Inicia sesión');const post=id=>posts.find(p=>p.id===Number(id))||fail('Publicación no encontrada');const own=id=>{const p=post(id);if(p.user_id!==me().id)fail('Sin permisos');return p};
export const mock={
 async register(data){if(users.some(u=>u.email===data.email))fail('Correo ya registrado');const u={id:uid++,name:data.name,email:data.email,avatar_url:null,contact_consent:false,created_at:now()};users.push(u);passwords.set(u.id,data.password);return u},
 async login(data){const u=users.find(u=>u.email===data.email&&passwords.get(u.id)===data.password);if(!u)fail('Credenciales incorrectas');session=u.id;return {token:'MOCK_ONLY',user:u}},logout(){session=null},
 async profile(){return me()},async updateProfile(data){const u={...me(),...data};users=users.map(x=>x.id===u.id?u:x);return u},
 async list(){me();return [...posts]},async detail(id){me();const p=post(id),u=users.find(x=>x.id===p.user_id);return {...p,seller:{id:u.id,name:u.name,contact_email:u.contact_consent?u.email:null}}},
 async create(data){const p={...data,id:pid++,user_id:me().id,created_at:now()};posts.push(p);return p},async update(id,data){const p={...own(id),...data};posts=posts.map(x=>x.id===p.id?p:x);return p},async remove(id){own(id);posts=posts.filter(p=>p.id!==Number(id));favorites=favorites.filter(f=>f.post_id!==Number(id))},
 async mine(){return posts.filter(p=>p.user_id===me().id)},async categories(){me();return categories},async favorites(){const u=me();return posts.filter(p=>favorites.some(f=>f.user_id===u.id&&f.post_id===p.id))},async addFavorite(id){const u=me();post(id);if(favorites.some(f=>f.user_id===u.id&&f.post_id===Number(id)))fail('Favorito duplicado');const f={id:fid++,user_id:u.id,post_id:Number(id),created_at:now()};favorites.push(f);return f},async removeFavorite(id){const u=me();favorites=favorites.filter(f=>!(f.user_id===u.id&&f.post_id===Number(id)))}
};
