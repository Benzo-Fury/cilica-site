---
title: Share a note
description: Share a note with people by email or by link, choose who can edit, write together, and stop sharing when you are done.
---

You can share any note with people on your server, or with anyone through a link. A shared note stays end-to-end encrypted: the people you share with get its key, and the server does not.

Sharing needs an account. You must be signed in to a server that offers sharing, on a plan that includes it. See [Accounts and servers](/docs/using/accounts-and-servers/).

:::columns left=person right=link
### With people, by email
- They need an account on the same server as you.
- They open the note in Cilica or in the server's web editor.
- Each person gets a role: **Can edit** or **Can view**.

---

### By link
- Anyone with the link can open the note in a browser.
- They do not need an account or the app.
- The link is **Can view** or **Can edit**, and a note has one link at a time.
:::

## Share with people by email

Start in the desktop app. A note that is not shared yet cannot be shared from the web editor.

1. Open the note.
2. Click the **Share** button, the people icon in the note's title band.
3. Type a name or an email address in **Name or email**.
4. Choose **Can edit** or **Can view**.
5. Click **Add**.

If you belong to an organisation on your server, its members appear as suggestions under "People in your organisation" once you have typed two characters. Picking a suggestion adds that person straight away.

The note then appears on the other person's devices under **Shared with me** in the sidebar. It may show as waiting for a short while: one of your computers has to be online to pass them the note's key.

### If they have no account

When nobody on your server has that email address, Cilica offers what the server allows:

- **Email the link** or **Copy link.** This turns on the note's link. Anyone who has the link can open the note without an account, so send it only to them.
- **Invite to sign up.** They get an email invitation, and receive the note once they have set up Cilica. This appears only when the server lets new people sign up.

If the server allows neither, ask whoever runs it to create an account for them.

## Roles

| Role | What they can do |
| --- | --- |
| Owner | Everything, and the only one who can change who has access. Each note has one owner. |
| Can edit | Read and change the note. |
| Can view | Read the note. In the app it is marked **View only**. |

As the owner, you change someone's role from the menu beside their name in **People with access**. The same menu has **Make owner** and **Remove**.

**Make owner** hands the note over. The new owner decides who has access, only they can change that, and you stay on as an editor.

## Share by link

1. Open the note's **Share** panel.
2. Under **General access**, change **Only people added** to **Anyone with the link**.
3. Choose **Can view** or **Can edit**.
4. Click **Copy link** at the top of the panel.

Anyone with the link can open the note in a browser. They do not need an account or the app. The note is decrypted in their browser, using a secret in the link that is never sent to the server.

- With a **Can view** link, people read the note.
- With a **Can edit** link, people are asked for a name first, so others can see who is typing. Nothing about them is kept in their browser. When they close the page, they are gone.

A note has one link at a time.

> **Warning:** A link is as private as the places you put it. Anyone who gets hold of it can open the note for as long as the link is on.

To turn the link off, set **General access** back to **Only people added**. The link stops working, and pages already open with it stop showing the note.

## Edit together

When several people have a shared note open, you see each other at work:

- Up to four faces appear in the note's title band, with a count for any more.
- A quiet line says who is editing.
- Each person's caret is a thin bar in their colour with their name above it, and their selection is shaded in the same colour.

Everyone's changes merge as they type. If you are offline, your changes are kept and merge when you are back.

Presence is encrypted like the note and is never stored. People reading through a **Can view** link neither see anyone nor appear to anyone.

Presence depends on your server and plan offering "Editing together". Without it, edits still sync, but you do not see each other's carets.

## Check who you are sharing with

Each person in **People with access** has a **Safety code**: twelve groups of five digits. Compare the numbers with the ones they see for you, in person or on a call you trust. If they match, it is really them.

If someone's keys change, Cilica warns you and shares nothing new with them until you compare codes again and confirm.

## Stop sharing

As the owner, you have three ways to pull a note back.

| To do this | Do this | What happens |
| --- | --- | --- |
| Remove one person | Choose **Remove** from the menu beside their name. | They get nothing new, and the note is removed from their devices the next time they are online. |
| Cancel an invitation | Click **Cancel invite** beside it. | The invitation stops working. |
| Stop sharing altogether | Click **Stop sharing** at the foot of the panel. | The note goes back to being only yours. It is removed from everyone else's devices the next time they are online, and the link stops working. |

> **Warning:** Removing access does not take back what someone has already seen. They could have copied the note's text before then. If the link is on and they have it, turn the link off too.

If a note was shared with you and you no longer want it, click **Leave** at the foot of the panel. The copy on your device is removed. To get it back, ask the owner to add you again. An owner cannot leave: stop sharing, or make someone else the owner first.

A shared note cannot be deleted for good while it is shared. Stop sharing it, or leave it, first.

## What the people you share with need

- **By email:** an account on the same server as you, and Cilica on their computer or the server's [web editor](/docs/using/web-editor/). They do not need a paid plan of their own to open notes shared with them. Your plan, as the owner, is the one that needs to include sharing.
- **By link:** a web browser. Nothing else.

## Limits

These limits come from the server. The numbers are the server's defaults, and whoever runs your server may have changed some of them.

| What | Limit |
| --- | --- |
| People on one note | 100 |
| Open invitations on one note | 50 |
| How long an invitation lasts | 14 days |
| Links per note | 1 |
| Adding people | 30 an hour and 200 a day |
| Suggestions shown as you type | 10 |
| Name shown on an edit link | 80 characters |

If you go over a limit, the server refuses and Cilica shows its message.

Sharing may also be unavailable for one of these reasons, which the Share panel tells you:

- You are not signed in to a server.
- Your server does not offer sharing. Ask whoever runs it.
- Your plan does not include sharing.
- Sharing by link is not available on your server or plan. Add people by email instead.
- You are not the note's owner. Only the owner can change who has access.

## Related

- [Accounts and servers](/docs/using/accounts-and-servers/)
- [Web editor](/docs/using/web-editor/)
- [Encryption and unlocking](/docs/using/encryption-and-unlocking/)
- [Privacy](/docs/using/privacy/)

<!-- CHECK: the sharing limits (100 people, 50 invitations, 14 days, 30 an hour and 200 a day, 10 suggestions) come from the server inventory and are not visible in the app; confirm before publishing -->
<!-- CHECK: the shared-link page has an "Open in Cilica" button, left out because no cilica:// link handler is registered in the desktop app -->
<!-- CHECK: reporting a shared link is not documented (the report dialog was removed from the working tree) -->
<!-- CHECK: "Everyone's changes merge as they type" and the offline merge are described from the sync design (note bodies sync as merging documents), not from UI copy -->
<!-- CHECK: sharing copy was re-checked only against the inventory; ShareDialog became SharePanel in the working tree, so re-check labels before publishing -->
