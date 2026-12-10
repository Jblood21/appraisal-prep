// Postgres when DATABASE_URL is set. Without it, Node's built-in SQLite in memory, erased on restart (testing only).
export const SCHEMA = `
create table if not exists users(
  id serial primary key, email text unique not null, pass text not null,
  verified boolean not null default false, disabled boolean not null default false, approved boolean not null default false,
  slug text unique, name text not null default '', title text not null default '', brokerage text not null default '',
  phone text not null default '', license text not null default '', website text not null default '',
  photo text not null default '', logo text not null default '', theme text not null default '', packets int not null default 0, last_sent timestamptz, notes text not null default '', created timestamptz not null default now());
create table if not exists sessions(hash text primary key, user_id int not null references users(id) on delete cascade, expires timestamptz not null);
create table if not exists activity(user_id int not null references users(id) on delete cascade, day text not null, seconds int not null default 0, views int not null default 0, primary key(user_id, day));
create table if not exists packet_log(user_id int not null references users(id) on delete cascade, day text not null);
create table if not exists meta(k text primary key, v text not null);
create table if not exists tokens(hash text primary key, user_id int not null references users(id) on delete cascade, kind text not null, expires timestamptz not null);
`;

export async function openDb(url = process.env.DATABASE_URL) {
  if (url) {
    const { default: pg } = await import("pg");
    const pool = new pg.Pool({ connectionString: url, max: 5, connectionTimeoutMillis: 5000, query_timeout: 10000, ssl: /render\.com/.test(url) ? { rejectUnauthorized: false } : undefined });
    pool.on("error", () => {});
    await pool.query(SCHEMA);
    await pool.query("alter table users add column if not exists approved boolean not null default false");
    await pool.query("alter table users add column if not exists theme text not null default ''");
    await pool.query("alter table users add column if not exists packets int not null default 0");
    await pool.query("alter table users add column if not exists last_sent timestamptz");
    await pool.query("alter table users add column if not exists notes text not null default ''");
    return { temporary: false, q: async (sql, args) => (await pool.query(sql, args)).rows };
  }
  // A full Postgres in memory is too big for a small host, so test mode uses SQLite with the same queries.
  const { DatabaseSync } = await import("node:sqlite");
  const db = new DatabaseSync(":memory:");
  db.function("now", () => new Date().toISOString());
  db.exec("pragma foreign_keys=on;" + SCHEMA.replace("serial primary key", "integer primary key autoincrement").replace("default now()", "default current_timestamp"));
  const plain = v => v instanceof Date ? v.toISOString() : v;
  return { temporary: true, q: async (sql, args = []) => db.prepare(sql.replace(/\$(\d+)/g, "?$1")).all(...args.map(plain)) };
}
