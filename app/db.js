// Postgres when DATABASE_URL is set. Without it, a built-in Postgres that is erased on restart (testing only).
const SCHEMA = `
create table if not exists users(
  id serial primary key, email text unique not null, pass text not null,
  verified boolean not null default false, disabled boolean not null default false,
  slug text unique, name text not null default '', title text not null default '', brokerage text not null default '',
  phone text not null default '', license text not null default '', website text not null default '',
  photo text not null default '', logo text not null default '', created timestamptz not null default now());
create table if not exists sessions(hash text primary key, user_id int not null references users(id) on delete cascade, expires timestamptz not null);
create table if not exists tokens(hash text primary key, user_id int not null references users(id) on delete cascade, kind text not null, expires timestamptz not null);
`;

export async function openDb(url = process.env.DATABASE_URL) {
  if (url) {
    const { default: pg } = await import("pg");
    const pool = new pg.Pool({ connectionString: url, max: 5, ssl: /render\.com/.test(url) ? { rejectUnauthorized: false } : undefined });
    pool.on("error", () => {});
    await pool.query(SCHEMA);
    return { temporary: false, q: async (sql, args) => (await pool.query(sql, args)).rows };
  }
  const { PGlite } = await import("@electric-sql/pglite");
  const db = new PGlite();
  await db.exec(SCHEMA);
  return { temporary: true, q: async (sql, args) => (await db.query(sql, args)).rows };
}
