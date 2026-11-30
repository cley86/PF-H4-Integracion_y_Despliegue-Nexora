import jwt from 'jsonwebtoken';
import {validationResult,body,param,query} from 'express-validator';
export const fail=(status,error,message)=>Object.assign(new Error(message),{status,error});
export const wrap=fn=>(req,res,next)=>Promise.resolve().then(()=>fn(req,res,next)).catch(next);
export const validate=(req,res,next)=>{const errors=validationResult(req); if(!errors.isEmpty()) return next(fail(400,'VALIDATION_ERROR','Datos inválidos: '+errors.array().map(e=>e.path).join(', '))); next();};
export const auth=(secret,db)=>wrap(async(req,res,next)=>{
 const match=/^Bearer ([^\s]+)$/i.exec(req.get('Authorization')||'');
 if(!match) throw fail(401,'UNAUTHORIZED','Token requerido');
 let decoded;try{decoded=jwt.verify(match[1],secret,{algorithms:['HS256'],issuer:'nexora',audience:'nexora-client'});}catch{throw fail(401,'UNAUTHORIZED','Token inválido o expirado');}
 const id=Number(decoded.sub);if(!Number.isInteger(id)||id<1)throw fail(401,'UNAUTHORIZED','Token inválido');
 if(!(await db.query('SELECT id FROM users WHERE id=$1',[id])).rowCount)throw fail(401,'UNAUTHORIZED','Usuario no disponible'); req.userId=id;next();
});
const https=v=>{try{return typeof v==='string'&&new URL(v).protocol==='https:';}catch{return false;}};
const password=()=>body('password').isString().isLength({min:8}).custom(v=>Buffer.byteLength(v,'utf8')<=72);
const email=()=>body('email').isString().trim().isLength({max:150}).isEmail().customSanitizer(v=>typeof v==='string'?v.toLowerCase():v);
const name=()=>body('name').isString().trim().isLength({min:1,max:100});
export const registration=[name(),email(),password()];
export const credentials=[email(),password()];
export const profile=[name().optional(),body('avatar_url').optional({values:'null'}).custom(https),body('contact_consent').optional().isBoolean().custom(v=>typeof v==='boolean'),body().custom(v=>v&&['name','avatar_url','contact_consent'].some(k=>Object.hasOwn(v,k)))];
export const positiveId=k=>param(k).isInt({min:1,max:2147483647}).toInt();
export const product=[body('title').isString().trim().isLength({min:1,max:150}),body('description').isString().trim().isLength({min:1,max:10000}),body('price').isFloat({min:0.01,max:99999999.99}).custom(v=>/^\d+(\.\d{1,2})?$/.test(String(v))).toFloat(),body('category_id').isInt({min:1,max:2147483647}).toInt(),body('condition').isIn(['nuevo','usado']),body('image_url').custom(https)];
export const filters=[query('search').optional().isString().isLength({max:150}),query('category_id').optional().isInt({min:1,max:2147483647}).toInt(),...['min_price','max_price'].map(k=>query(k).optional().isFloat({min:0,max:99999999.99}).toFloat()),query('condition').optional().isIn(['nuevo','usado']),query('sort').optional().isIn(['recent','asc','desc']),query().custom(v=>v.min_price===undefined||v.max_price===undefined||Number(v.min_price)<=Number(v.max_price))];
export const favorite=[body('post_id').isInt({min:1,max:2147483647}).toInt()];
export function errors(err,req,res,next){if(res.headersSent)return next(err); if(err.code==='23505')err=fail(409,'CONFLICT','El recurso ya existe'); else if(err.code==='23503'||err.code==='23514')err=fail(400,'VALIDATION_ERROR','Referencia o dato inválido'); else if(err.type==='entity.parse.failed')err=fail(400,'VALIDATION_ERROR','JSON inválido'); const status=err.status||500;if(status>=500)console.error(err);res.status(status).json({error:err.error||'INTERNAL_ERROR',message:status>=500?'Error interno del servidor':err.message});}
