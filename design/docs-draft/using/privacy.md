---
title: Privacy
description: Exactly what stays on your computer in Cilica, what leaves it, when, and who receives it.
---

Cilica keeps your notes, recordings and transcripts on your computer. By default the only thing it sends anywhere is a check for updates. Everything else on this page leaves your computer only after you choose a feature that needs it.

:::columns left=laptop right=sync
### Stays on your computer
- Notes, images, recordings and transcripts.
- Saved people and voiceprints.
- Conversations with Cilica, and the record of everything it did.
- API keys and encryption keys, in your system's keychain.

---

### Can leave it
- A check for updates. By default this is the only thing sent.
- What Cilica needs for a job, to the model provider you chose.
- Meeting audio, to a cloud transcription service you chose.
- Synced data, encrypted, to your server while you are signed in.
:::

## What stays on your computer

| What | Where it is kept |
| --- | --- |
| Notes, their versions, properties and links | A local database in Cilica's data folder |
| Images in notes | The data folder |
| Meeting recordings | The data folder, for as long as **Keep recordings for** says. The default is 30 days. |
| Transcripts, speakers, Saved people and voiceprints | The local database |
| Conversations with Cilica, and the record of everything it did | The local database |
| Settings | The local database |
| Speech and voice models | The data folder, once downloaded |
| API keys, your server session and your encryption keys | Your system's keychain |

Settings › General › About shows the path of the data folder under **Your data**. See [Where notes live](/docs/using/where-notes-live/).

These features run entirely on your computer and send nothing:

- Transcription with a local speech model, including the careful pass after a meeting.
- Telling speakers apart and recognising saved voices.
- Finding text in images.
- The thesaurus, search and the graph.
- Home's statistics, the swear jar and achievements.

## What leaves your computer, and when

| Feature | When | What is sent | To whom |
| --- | --- | --- | --- |
| Update check | 30 seconds after Cilica starts, every 6 hours, and when you click **Check for updates** | A request for the latest release. No note content. | GitHub |
| Speech and voice model download | When you download a model | A request for the model file. Each file is checked against a known fingerprint. | Hugging Face and GitHub |
| Ollama setup | When you choose Ollama on macOS and let Cilica install it | A request for the Ollama app. Ollama then downloads the models you pick. | ollama.com |
| Cilica, the assistant, with Anthropic | When you ask Cilica something, when a meeting summary is written, and for titles and suggestions | Your message and the note text, transcript or images Cilica needs for the job, with your API key | Anthropic |
| Cilica with an OpenAI-compatible provider | The same moments | The same content, with your key if the provider needs one | The address you entered |
| Cilica with Ollama | The same moments | The same content | Ollama on your own computer. Nothing leaves it. |
| Cilica with your server's models | The same moments, after you choose them | The same content | Your server, which passes it to the model provider it uses |
| Cloud transcription with your own key | While you record, after you choose a service and confirm | The audio of your meetings, with your API key | The service you chose: Soniox, AssemblyAI, Deepgram, OpenAI or a compatible service |
| Cilica Cloud transcription | While you record, after you choose it and confirm | The audio of your meetings | Your server, which passes it to its transcription provider |
| Saving an API key | When you save a key | One request to check the key works | That provider |
| Server lookup and sign-in | When you look up a server or sign in | A request to the server. Sign-in happens in your browser. | The server you chose |
| Sync | While you are signed in and unlocked | Your notes and other synced data, encrypted before they leave | Your server |
| Back up recordings | Only when you turn it on | Meeting recordings, encrypted | Your server |
| Sharing a note | When you share | The note, encrypted, and its key sealed for each person | Your server and the people you share with |
| Scheduled task run on the server | When you set a task to run on the server and confirm | The keys the server needs to read your notes for that run | Your server |
| Importing from another service with an API key | When you add that service's key and import | Requests for your own data | That service |
| Adding an image by web address | When you paste or insert an image link | One request for the image. No cookies or sign-in details go with it. | The site that hosts the image |

Notes never load images from the web when you open them. An image added by link is downloaded once and kept on your computer.

With suggestions on, Cilica also uses your model to suggest things to do for the open note. Turn off **Suggest things to do** in Settings › AI and Cilica only uses your model when you ask it something.

## Cilica, the assistant, and model providers

Cilica can only work with a model, and the model has to see what it is working on. Whatever you ask about is sent to the provider you chose in Settings › AI.

| Provider type | Where your note content goes |
| --- | --- |
| Anthropic, with your own key | To Anthropic, under your account with them and their terms |
| OpenAI-compatible, with your own key | To the service at the address you entered, under its terms |
| Ollama | Nowhere. The model runs on your computer. |
| Your server's models | Through your server to the provider it uses, under the server operator's account |

If you set up no model, the assistant sends nothing, and meeting transcripts are saved without a summary.

See [Models and keys](/docs/using/models-and-keys/).

## Recordings and transcription

No bot joins your calls. Cilica records your microphone and the call audio on your computer.

With a local speech model, audio never leaves your computer. With a cloud service, the audio of your meetings goes to that service to be turned into text while you record. Cilica asks before it sends any audio, and you can switch back at any time. In both cases the recordings, transcripts and notes are stored on your computer.

Voiceprints, which let Cilica recognise saved voices, are made and kept on your computer. They sync, encrypted, with the rest of Saved people if you sign in. Some places require people's consent before you keep one.

See [How recording works](/docs/using/how-recording-works/) and [Transcription](/docs/using/transcription/).

## Sync and what a server holds

When you sign in to a server, everything that syncs is encrypted on your computer before it is sent. The keys stay on your devices. The server stores your data and cannot read it.

:::flow
laptop | Your computer | Holds the keys
> Encrypted before it is sent | sealed
server | Your server | Stores your data and cannot read it
> Still encrypted | sealed
laptop | Your other computer | Holds the keys too
:::

A server cannot see:

- Note titles, notes, transcripts or attachments.
- Saved people or voiceprints.
- Your synced settings.
- Who is typing where in a shared note. Presence is encrypted and never stored.

A server can see:

- Your account: name, email address and whether it is verified.
- Your devices: their names, their platform and when each was last seen.
- The size, time and author device of each encrypted item, and how much storage you use.
- Who shares with whom, the role each person has, and open invitations with their email addresses.
- Whether a note has a link, and when it was made or turned off.
- IP addresses and browser details of sign-in sessions.
- How much transcription and model usage your account has used, by model or provider.
- The schedule of any task you run on the server.

This is true of Cilica Cloud and of a server you run yourself. See the [security model](/docs/self-hosting/security-model/) for the detail.

## Three cases where content passes through a server unencrypted

End-to-end encryption covers what is stored and synced. Three optional features work differently, because the server has to handle the content itself. Each is off until you choose it, and Cilica asks first.

| Feature | What passes through the server | What the server keeps |
| --- | --- | --- |
| The server's models for Cilica | Your prompts and Cilica's replies, including any note text sent with them. They pass through the server's memory unencrypted on the way to the model provider. | Not the content. It records how much you used. |
| Cilica Cloud transcription | The audio of your meetings and the text that comes back. They pass through the server's memory unencrypted on the way to the transcription provider. | Not the audio or the text. It records how many seconds you used. |
| Scheduled tasks run on the server | You hand the server's task runner the keys to your personal notes so it can work while your computers are off. While the task runs, the server can read your notes. | The result, encrypted so only you can open it. Nothing the task reads is kept. |

In the first two cases, the content also reaches a third party: the model or transcription provider the server uses, under the server operator's account and that provider's terms.

For a task run on the server, you are trusting whoever runs the server. The task only looks at the notes you set it to, but the keys you hand over could open all of your personal notes.

If you want nothing to pass through a server unencrypted, do not turn these on. Use your own API key or a local model, transcribe on your computer, and run tasks on your computer.

## Keys in the keychain

Secrets are kept in your system's keychain: Keychain on macOS, Credential Manager on Windows and the Secret Service on Linux. They are never written to Cilica's database or its files.

| What is stored | When |
| --- | --- |
| Your Anthropic or OpenAI-compatible API key | When you save one in Settings › AI |
| Your cloud transcription key | When you save one in Settings › Transcription |
| API keys for services you import from | When you add one in Settings › Import |
| Your session with a server | While you are signed in |
| Your end-to-end encryption keys | Once this computer has made them or been unlocked |

A saved key is never shown again. You can replace or remove it.

In the [web editor](/docs/using/web-editor/), a browser has no system keychain. Your keys and an encrypted copy of your notes are kept in that browser's own storage, locked with a key the browser will not hand over. Signing out deletes both.

## No telemetry

Cilica has no analytics, no usage tracking and no crash reporting. It does not tell anyone what you do in it.

## Logs

Cilica does not write a log file. Diagnostic messages go to the terminal only when you start Cilica from one, and they never include API keys or request headers.

The record of what the assistant did is kept inside Cilica, in Settings › Cilica activity. It is stored in your local database.

## Related

- [Where notes live](/docs/using/where-notes-live/)
- [Encryption and unlocking](/docs/using/encryption-and-unlocking/)
- [Models and keys](/docs/using/models-and-keys/)
- [Security model](/docs/self-hosting/security-model/)

<!-- CHECK: "Check spelling" is not listed among the on-device features because the inventory does not say how it works; add it if it is confirmed to use no network -->
<!-- CHECK: exact content sent to the model provider for titles and suggestions (note text or titles only) is not spelt out in the inventory -->
<!-- CHECK: the Claude Code provider is left out on purpose (experimental bridge, not for public docs) -->
<!-- CHECK: model download hosts are given as "Hugging Face and GitHub" (huggingface.co and raw.githubusercontent.com in code) -->
<!-- CHECK: whether Cilica Cloud's own operator-side handling matches the generic server description (the page treats Cilica Cloud as a Cilica server like any other) -->
