-- Solo lectura. Ejecutar en la instancia online autorizada.
SELECT table_name FROM information_schema.tables WHERE table_schema='public' AND table_name IN ('users','posts','categories','favorites') ORDER BY table_name;
SELECT version, applied_at FROM nexora_migrations;
SELECT COUNT(*) AS categorias FROM categories;
SELECT id, name, created_at FROM users ORDER BY id DESC LIMIT 10;
SELECT id, user_id, title, price, condition, created_at FROM posts ORDER BY id DESC LIMIT 10;
SELECT id,user_id,post_id,created_at FROM favorites ORDER BY id DESC LIMIT 10;
-- No consultar password_hash ni divulgar información personal.
