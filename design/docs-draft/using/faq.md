---
title: Frequently asked questions
description: Short answers about cost, open source, offline use, accounts, models, meeting bots, languages, export and mobile.
---

Short answers to the questions people ask first, with links to the pages that go further.

:::qa
### Is Cilica free?

Yes. The desktop app is free. You can write notes, record meetings and transcribe them on your computer without paying anyone.

Some things you can add have their own cost, paid to whoever provides them:

- A model for Cilica, the assistant, if you use a paid API key. A local model through Ollama costs nothing.
- A cloud transcription service, if you choose one over transcribing on your computer.
- A hosted account on Cilica Cloud, for sync, sharing and the web editor. What an account includes comes from its server.

### Is it open source?

The desktop app is open source under the GNU AGPL v3. You can use it, change it and share it, including at work. If you share a changed version, or run one for other people over a network, you must publish your source under the same licence.

The server, which provides sync and team features, is not open source. It is source-available under the Cilica Server License: free for individuals, non-profits and organisations of up to 10 people, with a commercial licence for larger organisations. See the [server licence](/docs/self-hosting/licence/).

The app's code is at [github.com/Benzo-Fury/cilica](https://github.com/Benzo-Fury/cilica).

### Does it work offline?

Yes. Notes, search, recording and transcription with a local speech model all work with no connection. Speech models download once and then work offline.

Three things need a connection: a cloud model for Cilica, the assistant, a cloud transcription service, and sync. If you are signed in to a server and go offline, your changes are kept and sync when you are back. With a local model through Ollama, the assistant works offline too.

### Do I need an account?

No. Cilica works fully on one computer with no account, and nothing is sent anywhere.

An account on a server is optional. It adds an encrypted backup, your notes on every device, notes in a browser and sharing. See [Accounts and servers](/docs/using/accounts-and-servers/).

### Where are my notes?

On your computer, in a local database inside Cilica's data folder, along with your images, recordings and speech models. Settings › General › About shows the folder's path under **Your data**.

If you sign in to a server, it holds an encrypted copy as well. The copy on your computer stays. See [Where notes live](/docs/using/where-notes-live/).

### Can I use my own model?

Yes. In Settings › AI you choose where Cilica's model runs:

- **Anthropic**, with your own API key.
- **OpenAI-compatible**, for any service or local server that speaks that API, such as OpenAI, OpenRouter, Groq or LM Studio.
- **Ollama**, for models that run on your computer with no key.

A server you sign in to may also offer its own models. See [Models and keys](/docs/using/models-and-keys/).

### Does a bot join my calls?

No. Cilica records your microphone and your computer's audio, on your computer. Nothing joins the meeting, and the other people see no extra participant.

Recording other people may need their consent where you or they live. Tell everyone on the call that you are taking notes. See [How recording works](/docs/using/how-recording-works/).

### Which languages does it transcribe?

The speech models that run on your computer are multilingual. Cilica detects the language by default, or you can pick one in Settings › Transcription: English, Spanish, French, German, Italian, Portuguese, Dutch, Swedish, Danish, Norwegian, Finnish, Polish, Japanese, Korean or Chinese.

Cloud transcription services have their own language lists. See [Transcription](/docs/using/transcription/).

Cilica's own interface is in English only.

### Can I get my notes out?

Yes, one note at a time. Open a note's **More** menu and choose **Export as Markdown…**. Cilica saves a Markdown file with the note's properties at the top and its images in an `attachments` folder beside it. **Copy as Markdown** puts the note on your clipboard.

There is no export of every note at once, and Markdown is the only format. See [Export and backup](/docs/using/export-and-backup/).

### Is there a mobile app?

No. Cilica is a desktop app. If your server offers the [web editor](/docs/using/web-editor/), you can read and write your notes in a browser on another computer.

### Which computers does it run on?

macOS 14.4 or later on Apple silicon, 64-bit Windows and 64-bit Linux. There is no build for Intel Macs. See [Install](/docs/using/install/).

### Does Cilica collect data about me?

No. There is no telemetry, analytics or crash reporting. By default the only thing Cilica contacts is GitHub, to check for updates. [Privacy](/docs/using/privacy/) lists everything that can leave your computer and when.

### Can the server read my notes?

Not what it stores. Notes are encrypted on your computer before they sync, and the keys stay on your devices. The server can see account details such as your email, device names, sizes and times.

There are three optional features where content passes through the server unencrypted: the server's models for Cilica, cloud transcription through the server, and scheduled tasks run on the server. Each is off until you choose it. See [Privacy](/docs/using/privacy/).

### How do I report a problem?

Open an issue on the app's GitHub repository. [Get help](/docs/using/get-help/) says what to include.
:::

## Related

- [Privacy](/docs/using/privacy/)
- [Accounts and servers](/docs/using/accounts-and-servers/)
- [Get help](/docs/using/get-help/)

<!-- CHECK: "Is Cilica free?": the README calls the app free and open source; no plan names, prices or allowances are stated for Cilica Cloud -->
<!-- CHECK: "Is there a mobile app?": the inventory says there is no mobile app; whether the web editor is supported in phone browsers is unknown, so the answer only mentions another computer -->
<!-- CHECK: "Does it work offline?": the assistant working offline with Ollama is inferred from Ollama running locally -->
<!-- CHECK: the licence summary (AGPL v3 for the app; server free for individuals, non-profits and organisations of up to 10 people) is taken from the app repo's README -->
