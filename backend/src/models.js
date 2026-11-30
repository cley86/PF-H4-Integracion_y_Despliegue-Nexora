const publicUser='id,name,email,avatar_url,contact_consent,created_at';
const postFields='title,description,price,category_id,condition,image_url';
const toPost=p=>p?{...p,price:Number(p.price)}:p;
export function models(db){
 const rows=async(sql,params=[]) => (await db.query(sql,params)).rows;
 const one=async(sql,params)=> (await rows(sql,params))[0];
 const values=d=>postFields.split(',').map(k=>d[k]);
 return {
 register:(d,hash)=>one(`INSERT INTO users(name,email,password_hash) VALUES($1,$2,$3) RETURNING ${publicUser}`,[d.name,d.email,hash]),
 credentials:email=>one('SELECT * FROM users WHERE email=$1',[email]),
 user:id=>one(`SELECT ${publicUser} FROM users WHERE id=$1`,[id]),
 updateUser:(id,d)=>{const keys=['name','avatar_url','contact_consent'].filter(k=>Object.hasOwn(d,k));return one(`UPDATE users SET ${keys.map((k,i)=>`${k}=$${i+2}`).join(',')} WHERE id=$1 RETURNING ${publicUser}`,[id,...keys.map(k=>d[k])]);},
 async list(q={}){const args=[],where=[];const add=(sql,v)=>{args.push(v);where.push(sql.replace('?',`$${args.length}`));};if(q.search)add('title ILIKE ?',`%${q.search}%`);if(q.category_id!==undefined)add('category_id=?',q.category_id);if(q.min_price!==undefined)add('price>=?',q.min_price);if(q.max_price!==undefined)add('price<=?',q.max_price);if(q.condition)add('condition=?',q.condition);const order={asc:'price ASC,id DESC',desc:'price DESC,id DESC',recent:'created_at DESC,id DESC'}[q.sort||'recent'];return (await rows(`SELECT * FROM posts ${where.length?'WHERE '+where.join(' AND '):''} ORDER BY ${order}`,args)).map(toPost);},
 async detail(id){return toPost(await one(`SELECT p.*,json_build_object('id',u.id,'name',u.name,'contact_email',CASE WHEN u.contact_consent THEN u.email ELSE NULL END) AS seller FROM posts p JOIN users u ON p.user_id=u.id WHERE p.id=$1`,[id]));},
 async create(id,d){return toPost(await one(`INSERT INTO posts(user_id,${postFields}) VALUES($1,$2,$3,$4,$5,$6,$7) RETURNING *`,[id,...values(d)]));},
 async update(id,uid,d){return toPost(await one(`UPDATE posts SET ${postFields.split(',').map((k,i)=>`${k}=$${i+3}`).join(',')} WHERE id=$1 AND user_id=$2 RETURNING *`,[id,uid,...values(d)]));},
 async remove(id,uid){return (await db.query('DELETE FROM posts WHERE id=$1 AND user_id=$2',[id,uid])).rowCount;},
 async mine(uid){return (await rows('SELECT * FROM posts WHERE user_id=$1 ORDER BY created_at DESC,id DESC',[uid])).map(toPost);},
 categories:()=>rows('SELECT * FROM categories ORDER BY id'),
 async favorites(uid){return (await rows('SELECT p.* FROM favorites f JOIN posts p ON p.id=f.post_id WHERE f.user_id=$1 ORDER BY f.created_at DESC,f.id DESC',[uid])).map(toPost);},
 addFavorite:(uid,id)=>one('INSERT INTO favorites(user_id,post_id) VALUES($1,$2) RETURNING *',[uid,id]),
 removeFavorite:(uid,id)=>db.query('DELETE FROM favorites WHERE user_id=$1 AND post_id=$2',[uid,id])
 };
}
