/**
 * The words on /self-host. Every claim here is checked against the server repository (its README,
 * `docs/` and `LICENSE.md`); when the server changes, change this with it.
 */
import type { ArtName } from "./pixelArt";

/** Where the server's source and licence are published. */
export const serverRepoUrl = "https://github.com/Benzo-Fury/cilica-server";
export const licenceUrl = `${serverRepoUrl}/blob/main/LICENSE.md`;
/** The first page of the self-hosting docs. */
export const guideUrl = "/docs/self-hosting/quick-start/";

/** What a server adds to the app, one illustration each. */
export const features: { art: ArtName; title: string; body: string }[] = [
  { art: "sync", title: "Sync between your computers", body: "Notes and their attachments stay in step everywhere you sign in. Each change is encrypted on the device that made it before it's sent." },
  { art: "backup", title: "An encrypted copy you hold", body: "Everything that syncs is also kept, still encrypted, in your own PostgreSQL and on your own disk or S3 bucket." },
  { art: "link", title: "Sharing, by account or by link", body: "Share a note with someone on your server, or with anyone who has its link. A link carries its key after the #, which browsers never send to a server." },
  { art: "together", title: "Editing together", body: "Open a shared note at the same time and you see each other's cursors and changes as they happen." },
  { art: "browser", title: "Cilica in a browser", body: "With the web editor installed, the server serves the app itself at /app, for the computer that isn't yours. Signing out wipes that browser's keys and its copy of your notes." },
  { art: "passkey", title: "Passkey unlock", body: "A passkey can unlock your notes on a new computer or browser, without another device or your recovery key to hand." },
  { art: "gateway", title: "One model key for everyone", body: "Add Anthropic, an OpenAI-compatible provider or Ollama once in the dashboard, and people on your server can use Cilica without a key of their own. Those requests pass through the server on their way to the provider." },
  { art: "mic", title: "Cloud transcription, shared", body: "The same for meetings: connect Soniox, Deepgram, AssemblyAI or OpenAI on the server for anyone who'd rather not transcribe on their own computer." },
  { art: "clock", title: "Tasks that run while you're away", body: "Scheduled tasks can run on the server with your computer off. A separate runner process opens one task for one run, proposes its changes and exits. Nothing changes until you accept." },
  { art: "dashboard", title: "An admin dashboard", body: "Accounts, organisations, plans, providers, background jobs and an audit log, built in at /admin. It shows metadata only, because that's all the server has." },
  { art: "plug", title: "An API and webhooks", body: "Everything the dashboard does is also a management API call, with scoped keys and an OpenAPI document. Signed webhooks tell your other systems what happened." },
  { art: "key", title: "Sign-in on your terms", body: "A new server is invite only. Open it to everyone or to your email domains when you want. Admins need a passkey or two-factor, and anything destructive asks them to confirm it's them again." },
];

/** The metadata a server needs to do its job. */
export const sees = [
  "Accounts: names, email addresses and sign-in details.",
  "Devices: their names, when they last synced, and the addresses they connect from.",
  "Sizes and timestamps: how much is stored and when each piece changed.",
  "Who shares with whom. It can't open the note, or see the key in a link.",
];

/** What only your devices can open. */
export const sealed = [
  "Notes and their titles.",
  "Attachments.",
  "Meeting transcripts, people and voiceprints.",
  "The settings that follow you between computers.",
  "The keys themselves. They're made on your devices and sealed before the server stores them.",
];

/** The three opt-in features where content does pass through the server. */
export const exceptions = [
  { title: "Cilica through the server's model key.", body: "What Cilica sends to the model, and the reply, pass through the server's memory on the way to the provider. They aren't stored or logged." },
  { title: "Cloud transcription through the server.", body: "The same goes for a meeting's audio and its transcript." },
  { title: "Tasks run on the server.", body: "While a task runs, its runner can read your personal notes. The app tells you this before you hand a task over." },
];

/** What it takes to run one. */
export const needs = [
  { label: "A machine", body: "Anything that runs Docker, or the single binary on its own. A small VPS or a home server will do." },
  { label: "PostgreSQL", body: "The only service the server depends on. The Compose file brings its own." },
  { label: "An address with TLS", body: "A host name and a reverse proxy such as Caddy or nginx in front. Apps and browsers only talk to it over HTTPS." },
  { label: "A way to send email", body: "SMTP, Resend or Postmark, so people can confirm their address and get sign-in links. Without it, only the owner can sign in." },
  { label: "For the web editor and server-run tasks", body: "Both are built from the app's source and added to the server's build. Sync, sharing by account and the dashboard need neither." },
  { label: "For more than one node", body: "Valkey to carry live updates between nodes, and S3 storage in place of the local disk." },
];

/** Why someone would run their own. */
export const reasons = [
  { title: "Your notes sit on hardware you chose", body: "Even encrypted, where data lives can matter: for work with rules about it, for a team that wants everything on its own network, or because you like it that way." },
  { title: "You don't have to trust the server", body: "It never holds a key, and what it stores it can't open. Your devices check every signature themselves, so a server can withhold a change but can't forge one. The format is documented and the source is there to read." },
  { title: "It's the whole thing", body: "There's one build of the server. On a new one, every account gets every feature with no limits, until you decide otherwise." },
  { title: "It's small enough to look after", body: "One process and one database. It applies its own migrations when it starts, never phones home, and after first start-up everything is a setting in the dashboard." },
];

/** The licence in plain terms: what's free, and the two things it doesn't allow. */
export const free = [
  { ok: true, title: "Personal use.", body: "Run it for yourself, your household and people you know." },
  { ok: true, title: "Companies of up to 10 people.", body: "Counting everyone who works there, not just those with an account." },
  { ok: true, title: "Charities, schools and public research.", body: "Free at any size." },
  { ok: true, title: "Trying it out.", body: "Any company can evaluate it for 30 days." },
  { ok: false, title: "Larger companies", body: "need a commercial licence, with 60 days to arrange one after growing past 10." },
  { ok: false, title: "Hosting it for others", body: "isn't allowed: you can't offer Cilica sync to other people or organisations as a service, paid or free." },
];

/** Questions a self-hoster asks before starting. */
export const questions = [
  { q: "Do I need a server to use Cilica?", a: "No. The app is complete on its own: notes, Cilica and meeting notes all work on one computer with nothing to sign in to. A server adds sync, sharing and the other things on this page." },
  { q: "Can whoever runs the server read my notes?", a: "Not what's stored: notes are encrypted on your devices with keys the server never holds, so the dashboard shows accounts, devices and sizes and nothing inside a note. Three features you can choose to use do pass content through the server while they work: its model key, its cloud transcription and tasks it runs for you." },
  { q: "What if I lose the server?", a: "Your notes are still on your computers, in full. Restore the database and stored files from a backup, or start a new server and sync to it again." },
  { q: "What if I lose all my devices?", a: "Your recovery key, or a passkey you've set up to unlock, opens your notes on a new computer. Without either, nobody can open the server's copy, admins included. You can start over with new keys and an empty account, so keep the recovery key somewhere safe." },
  { q: "Is the server open source?", a: "The app is, under the AGPL. The server is source-available: its code is public and free to run for personal use and companies of up to 10 people, and larger companies pay for a licence." },
  { q: "Does it work with one person as well as a team?", a: "Yes. It's the same build either way. A single node with PostgreSQL suits most people; add Valkey and S3 storage to spread it over several nodes." },
];
