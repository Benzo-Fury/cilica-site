---
title: Appearance
description: Choose light or dark, pick a theme and a note font, and see how Cilica follows Reduce motion and Reduce transparency.
---

Cilica has eleven themes, each with a light and a dark side. Seven stay as they are, and four change with the hour, the month or your notes. You set all of it in Settings › Appearance.

Open Settings with <kbd>Cmd</kbd>+<kbd>,</kbd>, or <kbd>Ctrl</kbd>+<kbd>,</kbd> on Windows and Linux, then choose **Appearance**.

## Light or dark

The **Light or dark** control has three options.

| Option | What it does |
| --- | --- |
| Auto | Follows your computer's light or dark setting. This is the default. |
| Light | Always uses the theme's light side. |
| Dark | Always uses the theme's dark side. |

Three themes treat Auto differently. All day and Open water follow the clock instead of your computer, and Night sky stays dark. You can still pick Light or Dark yourself under any theme.

## Themes

A theme sets the colours and paints a pixel landscape behind the window. The landscapes are pixel art drawn by Cilica as it runs, in the theme's own colours, so they repaint when you change theme or switch between light and dark. Each card on the Appearance page is painted live, as the theme looks at that moment.

:::themes
:::

The default theme is **Plain**.

### Still

These themes stay as they are.

| Theme | What it looks like |
| --- | --- |
| Plain | No landscape. Plain light and dark backgrounds with a graphite accent: near-black in light, near-white in dark. |
| Ridgeline | Layered mountain ridges at dawn in light, and at night under stars in dark. Clouds drift slowly across. |
| Dusk | A violet ridgeline. Lilac paper and a violet accent in light, plum neutrals and a lilac accent in dark. |
| Pines | A pine forest in mist, with sage neutrals and a deep green accent. The moon and stars come out in dark. |
| Mesa | Desert buttes and cacti at sunset, with sand neutrals and a rust accent. The moon comes out in dark. |
| Ocean | A coast with a headland, a lighthouse and a sail, with sea-glass neutrals and a cobalt accent. The lamp is lit in dark. |
| City | A skyline of glass towers in haze under a low sun, with steel neutrals and an indigo accent. In dark the windows are lit, with beacons on the masts, street lamps below and an amber accent. |

### Living

These themes change with the hour, the month or your notes. Cilica checks them every minute, and again whenever your computer switches between light and dark.

| Theme | What it follows | What it does over time |
| --- | --- | --- |
| All day | The clock | A ridgeline whose colours move through four looks: dawn from 5:30, day from 10:00, dusk from 17:30 and night from 20:30. The sun or moon travels across the sky by the hour. On Auto, dawn and day are light, and dusk and night are dark. |
| Four seasons | The month | The pine forest in the current season: blossom in spring, falling leaves in autumn and snow in winter. The colours change with the season too. In southern-hemisphere time zones the seasons are flipped, so December is summer. |
| Night sky | Your notes | A star for every note, each in its own fixed place, for up to your 1,500 newest notes. Notes from today are bright stars. Groups of three or more linked notes form constellations, joined along their links. The sky rebuilds at midnight. Dark by default on Auto. |
| Open water | The clock | Open sea with a buoy and a bank of cloud. On Auto it is light from 6:00 to 18:30, with cool white neutrals and a deep teal accent, and near-black blue at night, with a glowing sea-green accent and wave crests lit by phosphorescence. Now and then something rare passes through. |

### Sightings

While Open water is your theme, the Appearance page shows a **Sightings** row. Rare things pass through the sea a few times a month and are gone in seconds. The row counts how many of the six kinds you have seen on this device, and lists each one with the date you first saw it.

Sightings are kept per device and do not sync. They never start while the window is hidden or while Reduce motion is on. There is more on them in [Small touches](/docs/using/small-touches/).

## Other settings on the Appearance page

| Setting | What it does | Options | Default |
| --- | --- | --- | --- |
| Serif headings | Sets note titles and headings in Newsreader, a serif typeface. Shown only under a theme with a landscape. | On, off | On |
| Frosted controls | Menus, toasts and floating controls blur what is behind them. Turn it off for solid surfaces. | On, off | On |
| Note font | The typeface your notes are written in. Sans is Inter, Serif is Newsreader and Mono is Geist Mono. | Sans, Serif, Mono | Sans |
| When no note is open | Which face Home shows. See [Home](/docs/using/home/). | Random, or one face | Random |

Headings stay in Sans unless a theme with a landscape sets them in the serif.

Cilica has no accent colour picker, text size setting or density setting. The theme decides the accent.

Your theme, light or dark choice, note font, heading setting and Home face follow you to your other devices when you [sync](/docs/using/accounts-and-servers/).

## Reduce motion

Cilica follows your computer's Reduce motion setting. There is no separate switch for it in Cilica. When it is on:

- Landscapes stay still. Clouds do not drift, and Open water's sightings never start.
- Numbers that normally count up or roll jump straight to their value.
- Swear jar coins do not fly.
- The Home preview on the Appearance page does not cycle through faces.
- Pages and toasts fade instead of moving.

## Reduce transparency

Cilica also follows your computer's Reduce transparency setting. When it is on, or when you turn **Frosted controls** off, menus, toasts and floating controls become solid, and the window loses its see-through material.

With Frosted controls on, the window uses your system's own material: Liquid Glass on macOS 26 and later, the standard translucent material on macOS 14 and 15, Mica on Windows 11 and Acrylic on Windows 10. Linux windows are always solid.

## Related

- [Home](/docs/using/home/)
- [Small touches](/docs/using/small-touches/)
- [Settings](/docs/using/settings/)

<!-- CHECK: the theme list follows the code as of 2 Dec (apps/desktop/src/app/theme/themes.ts), which differs from the inventory: City is a still theme and Tide is no longer a theme of its own. Confirm before publishing. -->
<!-- CHECK: All day and Open water hours (5:30, 10:00, 17:30, 20:30; 6:00 to 18:30) are taken from the code and may change with the theme work in progress -->
