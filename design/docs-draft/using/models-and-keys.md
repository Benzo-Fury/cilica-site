---
title: Models and keys
description: Choose which language model Cilica uses, add an API key or run a model on your own computer, and see what is sent to a provider.
---

Cilica answers questions, edits notes and writes meeting summaries with a language model that you choose. All of it is set on one page: **Settings › AI**.

## Choose a provider

Open Settings with <kbd>Cmd</kbd>+<kbd>,</kbd> (<kbd>Ctrl</kbd>+<kbd>,</kbd> on Windows and Linux), go to **AI**, and pick from the **Provider** menu.

| Provider | Where the model runs | Key needed |
| --- | --- | --- |
| **Cilica** | A model offered by the server you are signed in to | No |
| **Anthropic** | Anthropic's API | Yes, your own |
| **OpenAI-compatible** | Any service that speaks the OpenAI API, such as OpenAI, OpenRouter or Groq, or LM Studio on your own computer | Yes, unless the address is on this computer |
| **Ollama** | On your computer | No |

Anthropic is the default and the one the app recommends.

The **Status** row under the menu reads **Ready** when Cilica can use the provider. When it reads **Not ready**, the row says what is missing, for example a key or a server address.

:::columns left=laptop right=key
### On your computer
- **Ollama**, or LM Studio through **OpenAI-compatible** with a local address.
- No key and no account.
- Your notes are processed on your computer.
- Larger models write better notes and need more memory.

---

### A provider, with your key
- **Anthropic**, or any service that speaks the OpenAI API.
- Your key is saved in your operating system's keychain.
- Requests go straight from your computer to the provider.
- Your messages and the notes Cilica reads are sent to it.
:::

### Cilica, through your server

This choice appears only when you are signed in to a server that offers models and your account includes them. You need no key: requests go to your server, and it passes them to the model.

1. Choose **Cilica** as the provider.
2. Under **Models**, pick a model for **Assistant and summaries** and one for **Titles and suggestions** from the menus. They list what your server offers.

The **Usage** group shows **Used this month** with the date it renews. Cilica tells you when you reach 80%, 90% and all of the month's use. A reply that has already started always finishes.

What your account includes comes from its server. If you sign out, Cilica switches back to the provider you used before.

> **Note:** With this provider, your messages and the note text Cilica reads pass through your server on their way to the model, and the server can read them as they pass. This is separate from sync, where notes are encrypted on your devices before they reach the server. See [Privacy](/docs/using/privacy/).

### Anthropic

1. Choose **Anthropic** as the provider.
2. Paste your API key into the **API key** row.
3. Click **Save key**.

Cilica checks the key with Anthropic when you save it. If the key is rejected it is not kept, and you are asked to check it and paste it again.

### OpenAI-compatible

Use this for OpenAI, OpenRouter, Groq, LM Studio, or any other server that uses the OpenAI API.

1. Choose **OpenAI-compatible** as the provider.
2. Enter the service's address in **Base URL**. The placeholder shows the form: `https://api.openai.com/v1`.
3. Paste your key into **API key** and click **Save key**.
4. Under **Models**, type the model names exactly as your provider lists them.

There are no presets. Cilica works out which service you are using from the address.

An address on your own computer, such as LM Studio's local server, works without a key. Any other address needs one.

> **Note:** Cilica's ability to search, read and edit notes depends on the model supporting tool use. A model without it can only chat.

### Ollama, on your computer

Ollama runs models locally, with no key and no account.

1. Choose **Ollama** as the provider.
2. If Ollama is not installed, click **Download Ollama**. If it is installed but not running, click **Start Ollama**.
3. Pick a model from the list and click **Download**.
4. When the download finishes, click **Use this model**.

Downloading and starting Ollama from inside Cilica works on macOS. On Windows and Linux, install Ollama from ollama.com first, then return to this page.

Choosing an Ollama model uses it for everything: answers, summaries, titles and suggestions.

| Model | Download | Memory needed | Notes |
| --- | --- | --- | --- |
| Qwen3 4B | 2.6 GB | 8 GB or more | Fast and light. Fine for titles and short summaries. |
| Qwen3 8B | 5.2 GB | 16 GB or more | Recommended. The best balance for most computers. |
| Qwen3 14B | 9.3 GB | 24 GB or more | Sharper summaries and edits. Slower. |
| gpt-oss 20B | 14 GB | 32 GB or more | Strongest reasoning in the list. Needs a lot of memory. |
| Qwen3-VL 4B | 3.3 GB | 8 GB or more | Can see images |
| Qwen3-VL 8B | 6.2 GB | 16 GB or more | Can see images |
| Gemma 4 12B | 8 GB | 16 GB or more | Can see images |
| Ministral 3 14B | 9.1 GB | 24 GB or more | Can see images |
| Qwen3.8 27B | 18 GB | 32 GB or more | Can see images |

Models you have already pulled in Ollama are listed too, with a line saying whether they can use Cilica's tools or can only chat.

Larger models write better notes and need more memory. Local models vary in quality, and small ones are less reliable at multi-step work such as filing or editing many notes.

## The two models

Cilica uses two models, and for Anthropic and OpenAI-compatible providers you can set each one under **Models**.

| Setting | Used for | Default with Anthropic |
| --- | --- | --- |
| **Assistant and summaries** | Answering you, editing notes, scheduled tasks and meeting summaries | `claude-sonnet-5-5` |
| **Titles and suggestions** | Conversation titles, meeting note titles and sidebar snippets, and the ideas under **Suggested** | `claude-haiku-5-5` |

A small, fast model is enough for the second. Type model names as your provider lists them.

## Where keys are stored

API keys are saved in your operating system's keychain: Keychain on macOS, Credential Manager on Windows, and the Secret Service on Linux. They are never written to Cilica's database or settings.

- After you save a key, the field shows that a key is saved. The key itself is never shown again.
- **Replace key** swaps it for a new one.
- **Remove** deletes it from the keychain.

If saving fails, check that your keychain is unlocked and try again.

Keys stay on the computer where you entered them. Your provider choice and keys do not sync between your devices, so set them up on each computer.

## Run fully on your computer

To use Cilica with nothing sent to any model provider:

1. In **Settings › AI**, choose **Ollama** and pick a local model.
2. In **Settings › Transcription**, keep **Transcribe on** set to **This computer**.

With both in place, your notes, audio and transcripts are processed on your computer. The remaining network traffic is the one-time model downloads and the check for app updates. [Privacy](/docs/using/privacy/) lists everything that can leave your computer.

LM Studio on your own computer works the same way through the **OpenAI-compatible** provider with a local address.

## What is sent to a provider, and when

Nothing is sent until a model is set up. After that, Cilica contacts your provider in these cases:

| When | What is sent |
| --- | --- |
| You send a message | Your message, the earlier messages in that conversation, and a short description of where you are: the open note's title and category, which panel is showing, whether a recording is running, and any text you have selected (up to 4,000 characters). |
| Cilica reads something to answer you | The notes, transcripts, search results or earlier versions it opens. Each one appears as a step in the conversation and as a row in Cilica activity. Images in a note are sent only when the model can see images and Cilica looks at them. |
| A recording ends | The meeting's transcript and anything you wrote in the note, so the summary can be written. A title and a one-line snippet are written by the fast model. |
| You open a note with the panel showing suggestions | The start of the note and of its transcript (up to 3,000 characters each), so the fast model can write ideas for it. Turn off **Suggest things to do** to stop this. |
| A conversation gets its first reply | The start of the conversation, so the fast model can give it a title. |
| A scheduled task runs | The task's instruction and the notes in its scope that Cilica reads. See [Scheduled tasks](/docs/using/scheduled-tasks/). |
| You save a key | One request to check that the key works. |

Some things are never sent to a model provider: your API keys for other services, meeting audio, and voiceprints. Audio goes to a transcription service only if you choose one. See [Transcription](/docs/using/transcription/).

Requests go straight from your computer to the provider you chose: Anthropic's API, the address you entered for an OpenAI-compatible service, or Ollama on your own computer. The **Cilica** provider is the exception, where requests go through your server.

## Other settings on this page

| Setting | Default | What it does |
| --- | --- | --- |
| **Apply edits without asking** | Off | Cilica's edits to a note apply at once, without waiting for your review on a diff card. Deleting, merging and moving many notes still ask first. |
| **Suggest things to do** | On | Shows up to 3 ideas for the open note when no conversation is open. |
| **Delete conversations after** | 7 days | Removes conversations that long after their last message. Options: 1 day, 7 days, 30 days, 90 days, Never. |

## Related

- [Ask Cilica](/docs/using/ask-cilica/)
- [Review and undo Cilica's changes](/docs/using/review-and-undo/)
- [Transcription](/docs/using/transcription/)
- [Privacy](/docs/using/privacy/)

<!-- CHECK: The provider menu also lists "Claude Code" (Experimental). Left out as instructed; readers will see it in the menu. Decide whether the page needs one line acknowledging it. -->
<!-- CHECK: Ollama on another machine: the Base URL row for Ollama only appears if an address is already saved, so a remote Ollama is not documented. -->
<!-- CHECK: The setup window's OpenAI-compatible form requires a key, so keyless LM Studio can only be connected from Settings. Page describes Settings only. -->
<!-- CHECK: "Recommended. The best balance for most computers." The app's catalogue says "most Macs"; reworded for all platforms. -->
<!-- CHECK: "Images … are sent only when the model can see images and Cilica looks at them": confirm no other path sends image data (text found in images is sent as part of a note). -->
<!-- CHECK: "A conversation gets its first reply: the start of the conversation is sent to the fast model for a title": the exact input to the title request is not in the inventory. -->
<!-- CHECK: Statement that the server can read content passing through the Cilica provider (AI gateway) follows the style guide; confirm wording with the server docs. -->
<!-- CHECK: Many in-app error messages still say "Settings › Cilica" where the page is labelled "AI". -->
<!-- CHECK: Model ids `claude-sonnet-5-5` and `claude-haiku-5-5` are the code defaults; confirm before publishing. -->
