import {createPool} from './db.js';
import {migrate} from './init.js';
const db=createPool();try{await migrate(db);console.log('Migraciones aplicadas');}finally{await db.end();}
