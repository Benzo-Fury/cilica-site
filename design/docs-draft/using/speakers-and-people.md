---
title: Speakers and people
description: How Cilica labels who is speaking, how to name speakers and fix mistakes, and how saved people and their voiceprints are kept and deleted.
---

Cilica tells the voices in a meeting apart and labels each line of the transcript with who said it. Name a speaker once and Cilica can recognise that voice in later meetings.

## Live speaker labels

While you record, each voice gets its own label: **Person 1**, **Person 2** and so on. This includes your own voice. Cilica does not assume that the microphone is you, because other people may be in the room with you.

- A line may sit under **Pending** for a few seconds until Cilica is sure who said it. It then moves to its speaker.
- If two labels turn out to be the same person, Cilica joins their lines.
- The **{N} speakers** chip at the top of the transcript lists everyone in the meeting. After the meeting it shows each person's share of the talking. Click someone to jump to where they first speak.

When the meeting ends, Cilica tidies the speakers: labels that said nothing are dropped, and voices it knows are named.

### Where voices are told apart

The **Label speakers** row in **Settings › Transcription** sets who does this work.

| Choice | What happens |
| --- | --- |
| **This computer** (default) | Cilica tells voices apart on your computer as people talk. Audio stays there. |
| Your cloud transcription service | Shown when the service you use can label speakers live: Soniox, Deepgram or AssemblyAI. The service labels each person. |
| **Off** | Voices are not told apart. Transcript lines carry no names, and the note says that speakers are not labelled in this meeting. |

Telling voices apart on your computer costs nothing but adds work while you record. On a computer with less memory or fewer cores, the settings page suggests the service's labels or turning labels off if recording feels slow.

## Name a speaker

A speaker keeps a label such as **Person 2** until you name them.

:::transcript
Maya: Let's ship the import fix before the beta.
Person 2: I can have it ready on Thursday.
Maya: Good. Can you check pricing by Friday as well?
Person 2: Yes, I will.
:::

1. Open the meeting's **Transcript** panel.
2. Click **Name this speaker** on an unnamed speaker's first line, or click any speaker's name.
3. In the **Who is speaking?** box, type a name or pick from the list.

The list offers these choices:

| Choice | What it does |
| --- | --- |
| Someone under **Saved people** | Links this speaker to that person. Everything they said in this meeting becomes theirs, and Cilica learns more of their voice. |
| Someone under **In this meeting** | Merges the two speakers into one. Use this when Cilica split one person into two labels. |
| **Add {name} as a new person** | Saves a new person and starts learning their voice. |
| **Call them {name} in this meeting only** | Names the speaker here without saving a person or a voiceprint. |
| **Unlink** | Breaks the link between this speaker and a saved person. |

You can name speakers during the recording or afterwards. Naming someone while recording teaches Cilica their voice from then on.

You can also ask Cilica: "The second speaker in this meeting is Sam."

## The "Is this …?" question

When a voice sounds like someone you have saved, Cilica does one of two things:

- **If it is confident,** it names the speaker itself.
- **If it is less sure,** it asks. A line under the speaker's first turn reads, for example, "Is Person 2 Sam?" with **Yes** and **No**.

After a meeting, a notification titled **Cilica may know a voice** points you to any questions still open, with a **Review** button.

Cilica's own guesses teach it nothing. Only a name you confirm or choose adds to what it knows of a voice, so a wrong guess does not reinforce itself.

To stop Cilica matching voices to saved people, turn off **Recognise saved voices** in **Settings › Transcription**. Speakers then stay **Person 1**, **Person 2** and so on until you name them.

## Saved people

Click **Saved people** in the sidebar, or choose **Open Saved people** in the command palette. The list shows everyone you have saved, with you first, then the people you met most recently.

Each person has a voice status:

| Status | Meaning |
| --- | --- |
| **Recognised** | Cilica has enough consistent samples to name them by itself. |
| **Still learning** | Cilica has heard them, but not enough, or their meetings do not sound alike yet. |
| **Voice not learnt** | Cilica has no samples of their voice. |

Click a person to open their page. It shows:

- Their name, which you can edit in place, and a colour for their lines in transcripts.
- A voice card that explains in plain words how well Cilica knows the voice and why.
- **Meetings with {name}**: each meeting they spoke in, how long they spoke, and whether Cilica learnt their voice from it.

### What a voiceprint is

A voiceprint is a set of numbers that describes how a voice sounds. Cilica works it out from stretches of a person's speech in a meeting. It is not a recording and cannot be played back.

Cilica keeps the 30 most recent samples for each person. Voices often sound different across microphones and rooms, so recognition improves once Cilica has heard someone in a few different meetings.

## Correct mistakes

### The wrong name on a speaker

Click the speaker's name and pick the right person. Everything that speaker said in the meeting moves to the person you pick.

### A few words under the wrong speaker

Once the meeting is finished, you can move part of a line:

1. Select the words in the transcript.
2. In the **Who said this?** box, pick who said them.

Only those words move, and the lines they were in are split. If the person is saved, Cilica learns their voice from those words too. A notification offers **Undo**.

### One person saved twice

Open one of the two people, open the **⋯** menu and choose **Merge into**, then pick the other. Their meetings and what Cilica learnt of their voice are combined. Cilica suggests a merge by itself when two saved people have similar names.

### A meeting that taught Cilica badly

If someone sounded unlike themselves in one meeting, for example on a poor line, that meeting can make recognition worse. On the person's page, find the meeting and use **Stop learning {name}'s voice from {title}**. Cilica forgets what it learnt from that meeting and does not learn from it again. The meeting and its transcript stay, with the person still named in it.

### Start a voice again

On the person's page, click **Forget voice**. Cilica deletes what it learnt of that voice and stops recognising them. The person, their meetings and the transcripts stay. Pick them for a speaker again to start afresh.

To clear every voice at once, open the **⋯** menu on the Saved people page and choose **Forget every voice…**. People, meetings and transcripts stay.

## Where voiceprints are stored

Voiceprints are worked out on your computer and stored in Cilica's database there, alongside your notes. They are never sent to a transcription service or to a model provider, and a scheduled task run on a server never reads them.

If you sign in to a server and sync, your Saved people and their voices sync to your other devices with the rest of your data, encrypted on your computer before they reach the server.

When you share a note, the people you share it with see speaker names in the transcript as plain text. Saved people and voiceprints are never shared.

> **Note:** A voiceprint is biometric data in many places, and some places require a person's consent before you keep one. If that applies to you, ask first, or use **Call them {name} in this meeting only**, which names a speaker without saving a voiceprint.

## Delete a person

1. Open the person's page.
2. Click **Delete {name}**, or open the **⋯** menu and choose **Delete {name}…**.
3. Confirm.

The person and their voiceprint are deleted. In the meetings they were in, they go back to being **Person 1**, **Person 2** and so on. The transcripts stay.

> **Warning:** Deleting a person cannot be undone. To stop Cilica recognising someone while keeping their name on past meetings, use **Forget voice** instead.

You cannot delete yourself from Saved people. You can forget your own voice, which keeps your meetings.

## Related

- [Transcription](/docs/using/transcription/)
- [Record a meeting](/docs/using/record-a-meeting/)
- [How recording works](/docs/using/how-recording-works/)
- [Privacy](/docs/using/privacy/)

<!-- CHECK: Voiceprint sync. docs/spec.md says "Saved people and their voices" sync when signed in, and the sync engine has voiceprint records, but the app's own copy says "Voiceprints stay on this computer". The page follows the spec and code; the in-app copy needs fixing or this needs correcting. -->
<!-- CHECK: The Saved people intro says "Voiceprints stay on this Mac." on every platform (hardcoded). Not quoted. -->
<!-- CHECK: The Saved people empty state says "choose Save as person", but the control is "Add {name} as a new person". Not quoted. -->
<!-- CHECK: Label speakers › Off: the app's hint says the transcript shows You and Others, but the code stores lines with no speaker and shows the "Speakers aren't labelled in this meeting" notice. The page documents the behaviour. -->
<!-- CHECK: After deleting a person, the delete dialog says speakers "go back to being Person 1, 2 and so on", while the toast and Cilica's confirmation card say "Their past meetings keep the speaker's name." The page follows the dialog. Confirm which is true. -->
<!-- CHECK: "A voiceprint… is not a recording and cannot be played back" is a plain description of a speaker embedding; confirm wording. -->
<!-- CHECK: "Cilica suggests a merge by itself when two saved people have similar names" (same first name, or one name starting another) shows as a notice on the person page. -->
<!-- CHECK: Voice samples per person (30) is marked unverified in the inventory's limits table, though section 4.7 cites `MAX_SAMPLES` in crates/store/src/transcripts.rs. -->
<!-- CHECK: Whether a moved-words Undo, and merging two people, can be reversed after the notification closes is not verified; merge is described without an undo. -->
