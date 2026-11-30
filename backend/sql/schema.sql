CREATE TABLE users (
 id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
 name VARCHAR(100) NOT NULL,
 email VARCHAR(150) UNIQUE NOT NULL CHECK (email = lower(email)),
 password_hash TEXT NOT NULL,
 avatar_url TEXT,
 contact_consent BOOLEAN NOT NULL DEFAULT FALSE,
 created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE categories (
 id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
 name VARCHAR(100) UNIQUE NOT NULL
);
CREATE TABLE posts (
 id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
 user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
 category_id INTEGER NOT NULL REFERENCES categories(id) ON DELETE RESTRICT,
 title VARCHAR(150) NOT NULL,
 description TEXT NOT NULL,
 price NUMERIC(10,2) NOT NULL CHECK (price > 0),
 image_url TEXT NOT NULL,
 condition VARCHAR(20) NOT NULL CHECK (condition IN ('nuevo','usado')),
 created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE favorites (
 id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
 user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
 post_id INTEGER NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
 created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
 UNIQUE(user_id,post_id)
);
CREATE INDEX posts_category_idx ON posts(category_id);
CREATE INDEX posts_user_idx ON posts(user_id);
CREATE INDEX favorites_post_idx ON favorites(post_id);
INSERT INTO categories(name) VALUES ('Computación'),('Celulares'),('Gaming'),('Audio'),('Accesorios'),('Fotografía'),('Smartwatch'),('Componentes'),('Otros');
