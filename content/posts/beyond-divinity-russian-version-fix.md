---
title: "Beyond Divinity: fixing the Russian edition"
description: "Fixes for Buka's Russian edition of Beyond Divinity: why it crashes, font and crash patches, a NO CD image and the game's backstory."
date: "2005-02-26T07:00:00-05:00"
lastmod: "2006-01-19T07:00:00-05:00"
aliases:
  - "/sormy.nm.ru/bd-rus.htm"
  - "/sormy.nm.ru/bd-soft.htm"
  - "/sormy.nm.ru/bd-lk.htm"
  - "/sormy.nm.ru/bd-font.htm"
  - "/sormy.nm.ru/bd-articles.htm"
---

Buka Entertainment published Beyond Divinity in Russia as «Оковы Судьбы». The release shipped with
poor fonts and crashed often. This post collects everything my old site, sormy.nm.ru, published
about the game, starting with «Исправление для русской версии от Sormy».

## Why it crashes

The game handles Unicode badly. Some characters, the bullet `•` in Buka's text above all, leak
memory, and the game eventually crashes.

## Fixes

| Fix                     | Author | Date       | Download                                                                                                                              |
| ----------------------- | ------ | ---------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| Fonts and crash fix 1.5 | Sormy  | 2005-02-26 | [bdfix.rar](https://files.artembutusov.com/sormy.nm.ru/files/bdfix.rar)                                                                                             |
| Crash fix               | Proha  | 2005-01-16 | [proha_bdfix.rar](https://files.artembutusov.com/sormy.nm.ru/files/proha_bdfix.rar)                                                                                 |
| Patch 1R                | Buka   | 2004-12    | [BD_Patch1R.zip](https://web.archive.org/web/20061012085811id_/http://www.buka.ru:80/sadm_files/BD_Patch1R.zip)                       |
| Patch 1.47              | Larian | 2005-05-31 | [BeyondDivinityPatch1.47.zip](https://web.archive.org/web/20201108044045id_/http://buka.ru/sadm_files/BeyondDivinityPatch1.47.zip)    |
| English patch 1.0.0.45  | Larian |            | [patch](https://web.archive.org/web/20040605082816id_/http://www.larian.com:80/riftrunner/support/BeyondDivinityEnglishPatch1.45.exe) |

- **Mine:** fonts matching the original English edition, Buka's patch 1R, and the bullets removed
  from `text.cmp` too.
- **Proha's:** for when nothing else helps. It cleans `equipment.txt`, an idea of Deniskiller's; its
  ReadMe has the details.
- **Buka's 1R:** strips the bullets from `equipment.txt`.
- **Larian's 1.47:** all earlier fixes in one, and saved games keep working.
- **The English 1.0.0.45:** the final English patch; Buka's edition already includes it.

Buka and Larian no longer host their patches; the links fetch copies saved by the Internet Archive.

Patch 1.47 fixes, among others:

- Locked chests open with a high enough Lockpicking skill; every chest in act 4 opens.
- The missing Parallel World key in act 3, and Tex's quest line about the key in act 4.
- Parallel World traders in act 5 no longer vanish; NPCs no longer fall off the map on Alt+Tab.
- Quest texts and experience rewards in act 3.
- Exploits: skill points by learning, saving and loading; pickpocketing with Ctrl+click.
- Skill points lost on Cancel; a crash on switching characters while learning a skill.
- Earthquake hitting the player after a teleport; "Too heavy!" repeating; large stamina potions;
  Identify; item requirements in the trade window; stamina and mana on a new game.
- Buying a lower skill level no longer lowers the one you have; an overloaded player can still use
  the inventory.

## NO CD

Buka's edition has no NO CD patch, so I made a disc image instead:
[bd_2cd_playimg.rar](https://files.artembutusov.com/sormy.nm.ru/files/bd_2cd_playimg.rar), 2004-11-09, in Media Descriptor
format. It is meant for owners of the licensed disc.

Mount it with Alcohol 120% with RMPS emulation on, or Daemon Tools. The protection check fails while
a physical CD or DVD drive is connected: unplug its power, disable its IDE channel in the BIOS, or
use [StarFuck](https://web.archive.org/web/20060102102647/http://www.project-starfuck.tk:80/), which hides physical drives from StarForce.

## Changing the game's font

The game draws its text with a TrueType font named in `fontlist.txt`, in the game's folder. Any
font installed in Windows works; leave out the style (Bold, Italic):

```text
DEFINE $TTFONTNAME "BDFont"
DEFINE $TTFONTANAME "BDFont"
```

The sizes follow. High resolutions need larger ones:

```text
DEFINE $STD_FONT_SIZE_0 16
DEFINE $STD_FONT_SIZE_1 14
DEFINE $STD_FONT_SIZE_2 14
DEFINE $STD_FONT_SIZE_3 14
DEFINE $STD_FONT_SIZE_4 12
DEFINE $DLG_FONT_SIZE 16
DEFINE $DIARY_LARGE_SIZE 20
DEFINE $DIARY_SMALL_SIZE 16
```

| Setting       | Text                           |
| ------------- | ------------------------------ |
| `STD_FONT`    | everything else, in five sizes |
| `DLG_FONT`    | dialogs                        |
| `DIARY_LARGE` | diary headings                 |
| `DIARY_SMALL` | diary text, books and scrolls  |

A font the game cannot read shows no text at all; quit with Alt+F4 and pick another.

## Modding tools

The text compiler, dialog compiler, font editor, archiver, music extractor and the Lombardic and
Calligrapher fonts work on Beyond Divinity as well; they are in the
[Divine Divinity post](/divine-divinity-russian-translation/).

## Articles

Sites that closed link to their copy in the Internet Archive.

- [«Дитя Хаоса»](https://files.artembutusov.com/sormy.nm.ru/files/beyond_ru_story.rar) ("Child of Chaos"), the game's backstory
  by Rhianna Pratchett, translated by Irina Izotova, late 2004.
- [A full walkthrough](https://files.artembutusov.com/sormy.nm.ru/files/bd_solution.rar), author unknown, late 2004.
- [Review](https://web.archive.org/web/20051231041501/http://www.csit.ws:80/doc/passing/57.php), Igromania: the skills and more.
- [Preview](https://web.archive.org/web/20060118044602/http://beyond-divinity.by.ru:80/article6.html), Tatyana Bychkova (Toffee).

## Links

- [beyond-divinity.by.ru](https://web.archive.org/web/20060101182149/http://beyond-divinity.by.ru:80/), the Russian portal, and
  [beyond-divinity.com](https://web.archive.org/web/20051224173028/http://www.beyond-divinity.com:80/), the English one.
- [Larian Studios](https://larian.com/) and [Buka](https://buka.ru/), the Russian publisher.
- [Kirill Pokrovsky](https://kirillpokrovsky.com/), the composer.
- [PlanetDivinity](https://web.archive.org/web/20060111041225/http://www.planetdivinity.com:80/).
