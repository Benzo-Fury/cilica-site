---
title: Transcription
description: Choose how Cilica turns speech into text, on your computer or with a cloud service, and get the most accurate transcript from it.
---

Cilica turns meeting audio into text with a transcription engine that you choose. The default runs on your computer, so audio never leaves it. Everything on this page is under **Settings › Transcription**.

## Two ways to transcribe

The **Transcribe on** row has two options.

:::columns left=laptop right=server
### This computer
- Audio goes nowhere. It is transcribed on your computer.
- Free.
- Works offline, once the model is downloaded.
- Quality depends on your computer and the model.
- A second pass after the call.

---

### Cloud service
- Audio goes to the service you pick.
- You pay the service, or it comes with your account on your server.
- Does not work offline.
- Good live text on any computer.
- No second pass after the call.
:::

If your computer has fewer than 4 processor cores or less than 8 GB of memory, the page says it may struggle to keep up with a live transcript, and suggests a cloud service.

## Transcribe on this computer

Cilica uses Whisper speech models. They download once and then work offline. All three understand many languages.

| Model | Download size | Best for |
| --- | --- | --- |
| **Base** | 147 MB | Older or slower computers. Small and quick. |
| **Small** | 487 MB | Better accuracy than Base at a moderate size. |
| **Large v3 Turbo** | 574 MB | The most accurate. Needs Apple silicon or a recent PC. |

The page marks one model **Recommended for this computer**:

- **Large v3 Turbo** on an Apple silicon Mac with 8 GB of memory or more, or on a computer with 8 or more cores and 16 GB or more.
- **Small** on a computer with 4 or more cores and 8 GB or more.
- **Base** on anything less.

Large v3 Turbo is the default.

### Download or change a model

1. Open **Settings › Transcription**.
2. Click **Download** beside a model. Cilica switches to it when the download finishes.
3. To switch between models you already have, click **Use this model**. The one in use is marked **In use**.

You can delete a model you no longer use. To delete the one in use, switch to another first.

Three small helper models download alongside the speech model, about 38 MB together. They detect when someone is speaking and tell voices apart.

## Use a cloud service with your own key

A cloud service gives good live text on any computer. The cost is that your meeting audio goes to that service.

| Service | How text arrives |
| --- | --- |
| **Soniox** | Live, as people speak |
| **AssemblyAI** | Live, as people speak |
| **Deepgram** | Live, as people speak |
| **OpenAI** | After each pause |
| **Other (OpenAI-compatible)**, such as Groq, Fireworks, Together, Mistral or your own server | After each pause |

The settings page shows an approximate price per hour beside each service. You pay the service directly, so check its own pricing.

To set one up:

1. Set **Transcribe on** to **Cloud service**.
2. Pick the service in the **Service** row.
3. Read the confirmation, titled **Send meeting audio to {name}?**, and click **Use {name}** to agree.
4. Paste your key into **API key** and click **Save key**. For an OpenAI-compatible service, fill in **Base URL** and **Model** first.
5. Click **Run test**.

The test plays an 11-second public-domain speech clip to the service, as a meeting would, and shows what comes back and how quickly the first words arrived. It costs well under a cent.

Your key is checked with the service when you save it and is stored in your system keychain, never in Cilica's files. A rejected key is not saved.

> **Note:** While you use a cloud service, the audio of your meetings goes to it, and its terms and privacy policy apply. Recordings, notes and transcripts are still stored on your computer. You can switch back to **This computer** at any time.

## Use Cilica Cloud, through your server

If you are signed in to a server that offers cloud transcription and your account includes it, **Cilica Cloud** appears first in the **Service** list. You need no key.

Before it is turned on, Cilica asks you to confirm, in a dialog titled **Send meeting audio to {provider} through {server}?** Meeting audio then goes through your server to the transcription service the server uses. The server can hear the audio as it passes. It passes the audio on without keeping it, and the transcription service's terms and privacy policy apply.

The page shows **Used this month** with a bar. Cilica tells you when you reach 80%, 90% and all of the month's use, and a meeting that is already being transcribed always finishes. What an account includes comes from its server.

If you sign out, or the server stops offering the service, Cilica switches back to the engine you used before and tells you.

## Live lines and the second pass

Transcription happens twice when you transcribe on your computer.

### During the call

Words appear on the **Transcript** panel as people speak. A word that is still being worked out shows in grey and settles in place. A line may sit under **Pending** for a few seconds until Cilica is sure who said it.

The view follows the newest words. Scroll up to read back, and click **Jump to live** to follow again.

### After the call

When you stop, Cilica transcribes the whole recording again, carefully. It catches words the live transcript missed. After a long meeting it takes a few minutes.

- The second pass always uses **Large v3 Turbo**, whichever model wrote the live lines. If that model is not downloaded, the live transcript is kept as it is and the page offers a **Download** button.
- It keeps who said what from the live transcript.
- If the second pass comes back with far fewer words than the live transcript for one side of the call, Cilica keeps the live text for that side.

The setting is **Improve the transcript when the meeting ends**, under **After the meeting**. It is on by default.

With a cloud service there is no second pass. The live transcript is the final one.

## Languages

The **Spoken language** row is set to **Detect automatically** by default. Detecting works for most meetings.

Pick a language if a meeting mixes languages. The menu offers English, Spanish, French, German, Italian, Portuguese, Dutch, Swedish, Danish, Norwegian, Finnish, Polish, Japanese, Korean and Chinese.

Your choice is passed to whichever engine you use. Cloud services differ in the languages they support and what they charge for them, so check the service's own documentation for languages outside this list.

## Tips for an accurate transcript

These follow from how Cilica works.

- **Use the largest model your computer handles.** Larger models are more accurate and slower. If the live transcript falls behind, step down a model and leave the second pass on to recover the detail afterwards.
- **Keep the second pass on.** It is where most corrections come from when you transcribe on your computer.
- **Check the microphone before an important call.** **Settings › Recording › Input** shows which microphone Cilica hears. If a transcript says nobody spoke, the wrong microphone was chosen or Cilica could not hear the call audio.
- **Allow system audio.** Without it, Cilica hears only you. Look for the **Recording your microphone only** notification.
- **Set the language when you know it.** Automatic detection can pick wrongly when a meeting switches between languages.
- **Watch for warnings during the call.** **Transcription is struggling** means parts of the live transcript may be missing. The audio is still being recorded.
- **Fix speakers afterwards.** If words landed under the wrong person, select them in the finished transcript and reassign them. See [Speakers and people](/docs/using/speakers-and-people/).

## If transcription stops during a meeting

| What you see | What it means |
| --- | --- |
| **Live transcript is off** | The engine could not load. The audio is still recorded. |
| **Live transcript stopped** | A cloud service's key or the network failed. Click **Open settings** to check the key. The audio is still recorded. |
| **Transcription is struggling** | The engine failed several times. Some of the meeting may be missing from the live transcript. |

A recording that was interrupted by a crash or a quit is finished with the model on your computer, never with a cloud service.

## Related

- [Record a meeting](/docs/using/record-a-meeting/)
- [How recording works](/docs/using/how-recording-works/)
- [Speakers and people](/docs/using/speakers-and-people/)
- [Privacy](/docs/using/privacy/)

<!-- CHECK: Per-hour prices for Soniox, AssemblyAI, Deepgram and OpenAI are shown in the app but left out here because third-party prices go stale. Confirm. -->
<!-- CHECK: Languages: only the 15 menu languages are verified. "60+ languages" for Soniox is the app's own hint and is not repeated. Which languages each cloud service supports is not verified. -->
<!-- CHECK: "about 38 MB together" sums Silero VAD (2.3 MB), pyannote segmentation (6 MB) and CAM++ (29.6 MB). -->
<!-- CHECK: "far fewer words" stands for the code's rule: a channel keeps its live text if the second pass returns under 50% of the words. -->
<!-- CHECK: "If the live transcript falls behind, step down a model and leave the second pass on" is advice derived from the second pass always using Large v3 Turbo. Confirm it is sound on slower computers, where the second pass also runs slower. -->
<!-- CHECK: After live audio fails with a cloud engine ("Live transcript stopped"), whether the missed part is ever transcribed afterwards is not verified. -->
<!-- CHECK: "The server can hear the audio as it passes" for Cilica Cloud follows the style guide. Confirm against the server docs. -->
<!-- CHECK: The speaker-label option Off has a hint in the app that does not match behaviour; speaker settings are documented on speakers-and-people. -->
