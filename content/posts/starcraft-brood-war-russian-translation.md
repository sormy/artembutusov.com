---
title: "StarCraft: Brood War in Russian: the translation and its tools"
description: "The fan Russian translation of StarCraft: Brood War by Sormy, with the modding tools to edit its menus, strings, fonts and maps."
date: "2005-08-26T08:00:00-04:00"
lastmod: "2007-02-04T07:00:00-05:00"
aliases:
  - "/sormy.nm.ru/sc-rus.htm"
  - "/sormy.nm.ru/sc-lk.htm"
---

After Divine Divinity, I translated Blizzard's StarCraft: Brood War into Russian, and wrote the
tools to do it. This post collects everything my old site, sormy.nm.ru, published about it as
«Русский перевод StarCraft: BroodWar».

## The translation

The last release is 2.06 (beta), from July 12, 2006, for StarCraft: Brood War 1.13 and 1.14:
[scbw_ru_by_sormy.rar](https://files.artembutusov.com/sormy.nm.ru/files/scbw_ru_by_sormy.rar). The help file inside covers
installation. The first, 2.00 beta, came out on October 4, 2005.

## Modding tools

Windows programs written in Delphi 7.

| Tool                                   | Version | Date       | Download                                                       |
| -------------------------------------- | ------- | ---------- | -------------------------------------------------------------- |
| Font editor, StarCraft and Warcraft II | 2.0     | 2006-07-12 | [program and source](https://files.artembutusov.com/sormy.nm.ru/files/blizfontedit_wsrc.rar) |
| Menu compiler, `*.bin`                 | 1.0     | 2005-08    | [program](https://files.artembutusov.com/sormy.nm.ru/files/scbincmp.rar)                     |
| String table compiler, `*.tbl`         | 1.0     | 2005-08    | [program](https://files.artembutusov.com/sormy.nm.ru/files/sctblcmp.rar)                     |
| Map text compiler, `*.chk`             | 0.11    | 2005-08-30 | [program](https://files.artembutusov.com/sormy.nm.ru/files/scchkcmp.rar)                     |

- The font editor is GPL-licensed; its archive carries the source.
- The menu and string table compilers both edit existing files and create new ones.
- The map text compiler works on raw maps: `.chk`, or `.scm` and `.scx` once unpacked. Version 0.11
  exports a string format better suited to translation.

## MPQ editors

The game's files live in MPQ archives. These are the editors I recommended then; closed sites
link to their copy in the Internet Archive:

- [MPQ Master, MPQ Workshop](https://web.archive.org/web/20060104072344/http://www.soarchin.com:80/)
- [WinMPQ](https://web.archive.org/web/20060105174654/http://shadowflare.gameproc.com:80/)
- [MPQ Editor, MPQ2000 and list files](http://www.zezula.net), Ladislav Zezula's; MPQ2000 is a
  command-line archiver.
