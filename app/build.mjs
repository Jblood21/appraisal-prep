// Builds the client tool for the accounts site: same source, mail goes to this server.
process.env.APT_OUT = ".app";
process.env.APT_MAILER = "/api/mail";
await import("../build.mjs");
