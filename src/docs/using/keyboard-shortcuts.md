---
title: "Keyboard shortcuts"
description: "Every default shortcut on Mac, Windows and Linux, which one works in the background, and how to change them on the Keybinds page."
---

This page lists every shortcut Cilica ships with and explains how to change them. Shortcuts follow the physical keys, so they work the same on any keyboard layout.

To see your current shortcuts inside Cilica, press <kbd>Cmd</kbd>+<kbd>/</kbd>, or <kbd>Ctrl</kbd>+<kbd>/</kbd> on Windows and Linux. The sheet lists every action that has a key, including any you have changed.

## Default shortcuts

### General

| Action | Mac | Windows and Linux |
| --- | --- | --- |
| Open command palette | <kbd>Cmd</kbd>+<kbd>K</kbd> | <kbd>Ctrl</kbd>+<kbd>K</kbd> |
| Open settings | <kbd>Cmd</kbd>+<kbd>,</kbd> | <kbd>Ctrl</kbd>+<kbd>,</kbd> |
| Show keyboard shortcuts | <kbd>Cmd</kbd>+<kbd>/</kbd> | <kbd>Ctrl</kbd>+<kbd>/</kbd> |
| Open graph | <kbd>Cmd</kbd>+<kbd>G</kbd> | <kbd>Ctrl</kbd>+<kbd>G</kbd> |
| Close the topmost layer | <kbd>Esc</kbd> | <kbd>Esc</kbd> |

### Notes

| Action | Mac | Windows and Linux | Works |
| --- | --- | --- | --- |
| New note | <kbd>Cmd</kbd>+<kbd>N</kbd> | <kbd>Ctrl</kbd>+<kbd>N</kbd> | Anywhere in Cilica |
| New category | <kbd>Cmd</kbd>+<kbd>Shift</kbd>+<kbd>N</kbd> | <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>N</kbd> | Anywhere in Cilica |
| Find in note | <kbd>Cmd</kbd>+<kbd>F</kbd> | <kbd>Ctrl</kbd>+<kbd>F</kbd> | While a note is open |
| Insert image | <kbd>Cmd</kbd>+<kbd>Shift</kbd>+<kbd>I</kbd> | <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>I</kbd> | While a note is open |
| Insert table | <kbd>Cmd</kbd>+<kbd>Option</kbd>+<kbd>T</kbd> | <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>T</kbd> | While a note is open |
| Swap Notes and Transcript | <kbd>Cmd</kbd>+<kbd>E</kbd> | <kbd>Ctrl</kbd>+<kbd>E</kbd> | While a note is open |
| Move note to Trash | <kbd>Cmd</kbd>+<kbd>Backspace</kbd> | <kbd>Ctrl</kbd>+<kbd>Backspace</kbd> | While a note is open, and not while typing in a text field |

### View

| Action | Mac | Windows and Linux |
| --- | --- | --- |
| Toggle assistant | <kbd>Cmd</kbd>+<kbd>J</kbd> | <kbd>Ctrl</kbd>+<kbd>J</kbd> |
| Toggle sidebar | <kbd>Cmd</kbd>+<kbd>\\</kbd> | <kbd>Ctrl</kbd>+<kbd>\\</kbd> |

### Recording

| Action | Mac | Windows and Linux | Works |
| --- | --- | --- | --- |
| Start or stop recording | <kbd>Cmd</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd> | <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd> | Everywhere, even when Cilica is in the background |

### Editing

These work while you are typing in a note.

| Action | Mac | Windows and Linux |
| --- | --- | --- |
| Undo | <kbd>Cmd</kbd>+<kbd>Z</kbd> | <kbd>Ctrl</kbd>+<kbd>Z</kbd> |
| Redo | <kbd>Cmd</kbd>+<kbd>Shift</kbd>+<kbd>Z</kbd> | <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>Z</kbd> |
| Move image up | <kbd>Option</kbd>+<kbd>Up</kbd> | <kbd>Alt</kbd>+<kbd>Up</kbd> |
| Move image down | <kbd>Option</kbd>+<kbd>Down</kbd> | <kbd>Alt</kbd>+<kbd>Down</kbd> |

On a Mac, <kbd>Cmd</kbd>+<kbd>Q</kbd> quits Cilica from the app menu. It asks first while a recording is running.

## The shortcut that works in the background

**Start or stop recording** is the only shortcut that works while another app is in front. Press it from your meeting app and Cilica starts recording without coming forward.

If another app already uses the same keys, Cilica cannot claim them. It tells you with a toast:

```text
⌘⇧R is already in use
Another app is using this shortcut, so it will not start recording. Choose a different one in Settings.
```

Pick different keys for it on the Keybinds page.

## Actions with no default key

These actions have no key until you give them one. You can also run each from the command palette. **Show note history** is listed there only while a note is open.

| Action | Group |
| --- | --- |
| Show note history | Notes |
| Open Trash | General |
| New conversation with Cilica | View |
| Open Saved people | General |
| Open Scheduled tasks | General |
| Open Cilica activity | General |

## Change a shortcut

1. Open Settings with <kbd>Cmd</kbd>+<kbd>,</kbd>, or <kbd>Ctrl</kbd>+<kbd>,</kbd> on Windows and Linux.
2. Choose **Keybinds**.
3. Click the shortcut you want to change. The button reads **Type a shortcut**.
4. Press the new keys.

While the button is listening:

- <kbd>Backspace</kbd> clears the shortcut, so the action has no key. The button then reads **Not set**.
- <kbd>Esc</kbd> cancels and keeps the old keys.

### Rules for new shortcuts

A shortcut must include <kbd>Cmd</kbd>, <kbd>Control</kbd> or <kbd>Option</kbd> on a Mac, or <kbd>Ctrl</kbd> or <kbd>Alt</kbd> on Windows and Linux, so that ordinary typing never triggers it. Function keys are the exception: they work alone.

If the keys already belong to another action, Cilica says which one and offers two buttons. **Cancel** keeps things as they were. **Use for** followed by the action's name moves the keys to the new action and leaves the other one with no key.

If two actions still end up sharing keys, a banner on the page says so. The first action in the list wins.

### Reset shortcuts

Each shortcut you have changed shows a reset icon that puts back its default. **Reset all shortcuts** puts every shortcut back at once.

## Keys you cannot change

Three shortcuts are fixed:

- <kbd>Esc</kbd>, which closes the topmost layer.
- <kbd>Option</kbd>+<kbd>Up</kbd> and <kbd>Option</kbd>+<kbd>Down</kbd>, or <kbd>Alt</kbd>+<kbd>Up</kbd> and <kbd>Alt</kbd>+<kbd>Down</kbd> on Windows and Linux, which move an image.

Every other action on this page can be rebound.

## Shortcuts in the web editor

The [web editor](/docs/using/web-editor/) has a Keybinds page too. It leaves out the shortcuts for things a browser cannot do: inserting an image, swapping Notes and Transcript, note history, recording, the assistant, Saved people, Scheduled tasks and Cilica activity.

Your shortcuts follow you to your other devices when you [sync](/docs/using/accounts-and-servers/).

## Related

- [Search](/docs/using/search/)
- [Settings](/docs/using/settings/)
- [Record a meeting](/docs/using/record-a-meeting/)
