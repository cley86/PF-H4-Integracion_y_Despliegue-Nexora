import express from 'express';import cors from 'cors';import helmet from 'helmet';import rateLimit from 'express-rate-limit';import bcrypt from 'bcryptjs';import jwt from 'jsonwebtoken';
import {models} from './models.js';import * as m from './middleware.js';
export function createApp({db,secret,origins=['http://localhost:5173','http://127.0.0.1:5173']}){
 if(!secret||secret.length<32||secret.startsWith('CAMBIAR'))throw new Error('Configura JWT_SECRET seguro (mínimo 32 caracteres)');
 const app=express(),r=express.Router(),s=models(db),w=m.wrap,v=m.validate,auth=m.auth(secret,db);
 if(process.env.TRUST_PROXY==='1')app.set('trust proxy',1);
 app.use(helmet());app.use(cors({origin:(origin,cb)=>cb(null,!origin||origins.includes(origin)),methods:['GET','POST','PUT','PATCH','DELETE','OPTIONS'],allowedHeaders:['Content-Type','Authorization']}));app.use(express.json({limit:'100kb'}));
 const limiter=rateLimit({windowMs:15*60*1000,limit:50,standardHeaders:true,legacyHeaders:false,handler:(_req,res)=>res.status(429).json({error:'RATE_LIMIT',message:'Demasiadas solicitudes'})});
 const missing=()=>m.fail(404,'NOT_FOUND','Recurso no encontrado');
 const owned=async(req)=>{const p=await s.detail(req.params.id);if(!p)throw missing();if(p.user_id!==req.userId)throw m.fail(403,'FORBIDDEN','No eres propietario de la publicación');};
 r.post('/users',limiter,m.registration,v,w(async(req,res)=>res.status(201).json(await s.register(req.body,await bcrypt.hash(req.body.password,12)))));
 r.post('/login',limiter,m.credentials,v,w(async(req,res)=>{const u=await s.credentials(req.body.email);if(!u||!await bcrypt.compare(req.body.password,u.password_hash))throw m.fail(401,'UNAUTHORIZED','Credenciales incorrectas');const token=jwt.sign({},secret,{subject:String(u.id),issuer:'nexora',audience:'nexora-client',algorithm:'HS256',expiresIn:'1h'});res.json({token,user:await s.user(u.id)});}));
 r.use(auth);
 r.get('/users/me',w(async(req,res)=>res.json(await s.user(req.userId))));
 r.patch('/users/me',m.profile,v,w(async(req,res)=>res.json(await s.updateUser(req.userId,req.body))));
 r.get('/users/me/posts',w(async(req,res)=>res.json(await s.mine(req.userId))));
 r.get('/categories',w(async(req,res)=>res.json(await s.categories())));
 r.get('/posts',m.filters,v,w(async(req,res)=>res.json(await s.list(req.query))));
 r.get('/posts/:id',m.positiveId('id'),v,w(async(req,res)=>{const p=await s.detail(req.params.id);if(!p)throw missing();res.json(p);}));
 r.post('/posts',m.product,v,w(async(req,res)=>res.status(201).json(await s.create(req.userId,req.body))));
 r.put('/posts/:id',m.positiveId('id'),m.product,v,w(async(req,res)=>{await owned(req);const p=await s.update(req.params.id,req.userId,req.body);if(!p)throw missing();res.json(p);}));
 r.delete('/posts/:id',m.positiveId('id'),v,w(async(req,res)=>{await owned(req);if(!await s.remove(req.params.id,req.userId))throw missing();res.sendStatus(204);}));
 r.get('/favorites',w(async(req,res)=>res.json(await s.favorites(req.userId))));
 r.post('/favorites',m.favorite,v,w(async(req,res)=>{if(!await s.detail(req.body.post_id))throw missing();res.status(201).json(await s.addFavorite(req.userId,req.body.post_id));}));
 r.delete('/favorites/:postId',m.positiveId('postId'),v,w(async(req,res)=>{await s.removeFavorite(req.userId,req.params.postId);res.sendStatus(204);}));
 app.get('/health',w(async(_req,res)=>{try{await db.query('SELECT 1 FROM categories LIMIT 1');res.json({status:'ok',database:'connected'});}catch{res.status(503).json({status:'unavailable'});}}));
 app.use('/api',r);app.use((_req,_res,next)=>next(missing()));app.use(m.errors);return app;
}
