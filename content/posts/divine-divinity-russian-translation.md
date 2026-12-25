---
title: "Divine Divinity in Russian: the translation and its tools"
description: "The fan Russian translation of Divine Divinity by Sormy and Toffee, with the modding tools, fonts, official patches and cutscenes."
date: "2004-12-15T07:00:00-05:00"
lastmod: "2026-12-24T23:38:17-05:00"
aliases:
  - "/sormy.nm.ru/dd-rus.htm"
  - "/sormy.nm.ru/dd-soft.htm"
  - "/sormy.nm.ru/dd-lk.htm"
  - "/sormy.nm.ru/dd-articles.htm"
  - "/sormy.nm.ru/dd-video.htm"
---

Between 2003 and 2006, Toffee (Tatyana Bychkova) and I translated Larian Studios' Divine Divinity
into Russian. I wrote the tools that unpack and rebuild the game's text, dialogs, fonts and
archives; Toffee translated the in-game text. This post collects everything my old site,
sormy.nm.ru, published about the game, starting with «Русский перевод Divine Divinity от Sormy &
Toffee».

![The original Divine Divinity box](https://files.artembutusov.com/sormy.nm.ru/images/Divine_Divinity_-_Front.jpg)

## The translation

The last release is 1.4.1.3 (Release Candidate 5), from January 19, 2006:
[sormy_and_toffee_dd_rus.rar](https://files.artembutusov.com/sormy.nm.ru/files/sormy_and_toffee_dd_rus.rar).

- Installs over the English, German and the pirated "Russian" (really English) editions.
- Supports game versions 1.29 and 1.34. The German edition must be patched to 1.29 first.
- The installer's ReadMe covers the details.

| Part                      | Who                                           |
| ------------------------- | --------------------------------------------- |
| Idea, tools, fonts, setup | Sormy                                         |
| In-game text              | Tatyana Bychkova (Toffee)                     |
| Game backstory            | Sormy, N. Poryadin (N.Sharp), E. Ovchinnikova |
| NO CD                     | Ipse                                          |

Parts of V. Klubov's earlier fix for the pirated edition went into the translation.

| Version          | Date       | Changes                                                                  |
| ---------------- | ---------- | ------------------------------------------------------------------------ |
| 1.1.0.5 beta     | 2004-12-15 | installer fixes                                                          |
| 1.2.0.0 beta     | 2004-12-20 | save reloader built in                                                   |
| 1.3.0.0          | 2005-01-31 | backstory translated; German edition; backup and rollback; new installer |
| 1.3.0.1          | 2005-02-26 |                                                                          |
| 1.4.0.0 RC1      | 2005-07-18 |                                                                          |
| 1.4.0.2, 1.4.0.4 | 2005-10    |                                                                          |
| 1.4.1.0          | 2005-12-04 | two major bugs fixed                                                     |
| 1.4.1.3 RC5      | 2006-01-19 |                                                                          |

The backstory, a short fantasy story shipped with the game, is also a PDF of its own:
[divine_ru_story.rar](https://files.artembutusov.com/sormy.nm.ru/files/divine_ru_story.rar). Its second edition, from August
2005, was polished into literary Russian by N.Sharp.

## Official patches

Larian no longer hosts these; the links fetch copies saved by the Internet Archive.

- [English 1.29 to 1.34](https://web.archive.org/web/20051028211027id_/http://www.larian.com:80/Site/fix/DivPatch_English.exe), the final patch.
- [German 1.00 to 1.29](https://web.archive.org/web/20051028205920id_/http://www.larian.com:80/Site/fix/DivPatchV1_1b.exe): needed for the
  translation; old saved games stop working.
- German 1.29 to 1.34: no copy survives.
- [French 1.29 to 1.34](https://web.archive.org/web/20051028210807id_/http://www.larian.com:80/Site/fix/DivPatch_French.exe).

## Modding tools

Everything needed to translate Divine Divinity into any language; nobody ever voiced it in Russian,
though the tools cover that too. Most also work with Beyond Divinity. The originals are Windows
programs written in Delphi 7.

| Tool                                  | Version | Date       | Download                                                                              | New era                            |
| ------------------------------------- | ------- | ---------- | ------------------------------------------------------------------------------------- | ---------------------------------- |
| Text compiler, `text.cmp`             | 2.0     | 2004-08-28 | [program](https://files.artembutusov.com/sormy.nm.ru/files/ddbdtc.rar), [source](https://files.artembutusov.com/sormy.nm.ru/files/ddbdtc_src.rar) |                                    |
| Dialog compiler, `dialogtxt.dat`      | 1.2     | 2005-01-19 | [program](https://files.artembutusov.com/sormy.nm.ru/files/ddbddc.rar), [source](https://files.artembutusov.com/sormy.nm.ru/files/ddbddc_src.rar) |                                    |
| Font editor, ML `*.fnt`               | 1.2     | 2005-01-19 | [program](https://files.artembutusov.com/sormy.nm.ru/files/ddbdfe.rar), [source](https://files.artembutusov.com/sormy.nm.ru/files/ddbdfe_src.rar) |                                    |
| Translation tool, `mono.cmp` and more | 5.5     | 2005-01-19 | [program](https://files.artembutusov.com/sormy.nm.ru/files/ddtt.rar), [source](https://files.artembutusov.com/sormy.nm.ru/files/ddtt_src.rar)     | [ddtt](https://github.com/sormy/ddtt) |
| Archiver, `*.cmp`                     | 1.0     | 2005-08    | [program](https://files.artembutusov.com/sormy.nm.ru/files/ddcmpa.rar)                                              | [ddcmpa](https://github.com/sormy/ddcmpa) |
| Music extractor                       | 3.0     | 2005-08-30 | [program](https://files.artembutusov.com/sormy.nm.ru/files/ddme.rar)                                                |                                    |
| Raster fonts, Russian and English     | 1.0.2   | 2005-01-19 | [fonts](https://files.artembutusov.com/sormy.nm.ru/files/ddrf.rar)                                                  |                                    |

- The translation tool also covers `itemgen.cmp` and `treasure.cmp`; it guesses which bytes are
  text, so check the output.
- The archiver unpacks and rebuilds `sound.cmp`, `voice.cmp`, `global.cmp` and the like; some
  `.cmp` files are not archives.
- The music extractor keeps the original file names since version 3.0.
- The raster fonts add Cyrillic to the game; the translation already includes them.

The new-era programs were written two decades after the originals; they run on any system with
Python 3 and need no libraries beyond it. [ddtt](https://github.com/sormy/ddtt) extracts the text
to UTF-8 files and builds them back, with `--charset cp1251` for the Russian text.
[ddcmpa](https://github.com/sormy/ddcmpa) lists, unpacks and rebuilds the archives and can recover
their encryption key; it needs Python 3.9 or newer, and the original tool's source code is lost.

Two TrueType fonts, used by both Divinity games:

- [Lombardic Rus](https://files.artembutusov.com/sormy.nm.ru/files/lombardic_rus.rar), the main menu font, with Cyrillic added
  to the original Lynn of Larian Studios sent me. Buka used it on the cover of Beyond Divinity.
- [Calligrapher Rus](https://files.artembutusov.com/sormy.nm.ru/files/calligrapher_rus.rar), the font of books, scrolls and the
  diary, adapted for the games.

## Other people's tools

| Tool                    | Author              | Download                                        |
| ----------------------- | ------------------- | ----------------------------------------------- |
| Save editor 0.1.0b      | iZakaroN, 2002      | [program](https://files.artembutusov.com/sormy.nm.ru/files/DDSaveEditor.rar)  |
| Items editor, 1.29 only | Igel, 2003          | [program](https://files.artembutusov.com/sormy.nm.ru/files/DDItemsEditor.rar) |
| Trainer, 1.29 only      | Team Deviance, 2002 | [program](https://files.artembutusov.com/sormy.nm.ru/files/dd129trainer.rar)  |

- The save editor works with 1.34 too. Add free points in it and spend them in the game; editing
  Strength, Dexterity and the other attributes directly breaks things.
- Sergey Zulfigarov translated the trainer into Russian.
- The trainer goes in `Divine Divinity\Run\` and starts the game. Keys 1 to 9 give health, mana,
  stamina, carrying weight, experience, bonus points, full potions and skill points; F1 kills
  with one hit; F2 restores everything.

## NO CD

| Patch           | Author   | Date       | Kind              | Download                                          |
| --------------- | -------- | ---------- | ----------------- | ------------------------------------------------- |
| 1.29 loader     | unknown  | 2002-12-12 | loader            | [program](https://files.artembutusov.com/sormy.nm.ru/files/dd129nocdLOADER.rar) |
| 1.29 executable | gimpsRus | 2002-09-14 | patched `div.exe` | [program](https://files.artembutusov.com/sormy.nm.ru/files/dd129nocdEXE.rar)    |
| 1.34 patcher    | FBSA     | 2003       | patcher           | [program](https://files.artembutusov.com/sormy.nm.ru/files/dd134nocdFIX.rar)    |

Each goes into `Divine Divinity\Run\`: start the game through `loader.exe`, replace `div.exe`, or
run `Crack134.exe` once against an original 1.34 executable.

- The cutscenes stop playing; the videos below have them.
- The game can misbehave in places, hanging or dropping you between worlds. Put the original
  executable back to get past that spot.
- The patched executable breaks the dialogs of the pirated Russian edition; the translation above
  fixes them.

## Cutscenes

The pirated Russian edition shipped the cutscenes cut down to almost nothing, so I published them
all, compressed with DivX 5 and LAME MP3. RAD Video Tools turns them back into Bink files for the
game: they replace the ones in `disc3\static` on the third disc, or in an image of it.

| Video                                                                 | Original     | Contents                      |
| --------------------------------------------------------------------- | ------------ | ----------------------------- |
| [CDV logo](https://files.artembutusov.com/sormy.nm.ru/ddavi/sormy.nm.ru_cdv.avi), 0.8 MB            | `cdv.bik`    | the German publisher          |
| [Larian logo](https://files.artembutusov.com/sormy.nm.ru/ddavi/sormy.nm.ru_larian.avi), 0.6 MB      | `larian.bik` | the developer                 |
| [Intro](https://files.artembutusov.com/sormy.nm.ru/ddavi/sormy.nm.ru_kz.avi), 3.5 MB                | `kz.bik`     | the opening                   |
| [Council of Seven](https://files.artembutusov.com/sormy.nm.ru/ddavi/sormy.nm.ru_scene1.avi), 4.4 MB | `scene1.bik` | the council revives a goddess |
| [Ending](https://files.artembutusov.com/sormy.nm.ru/ddavi/sormy.nm.ru_scene2.avi), 3.5 MB           | `scene2.bik` | the demon falls               |

The intro: three dark mages wake a sleeping child-god while a lone warrior fights orcs in the
forest. The god, now a woman in chains, splits into three when a mage strikes her chains with a
sword; they rise as pillars of light, and one lifts the dying warrior from under an orc's blade.
Later a cat finds his body and runs for its master.

The ending: the demon falls into the abyss and the sword follows. On the altar lies a baby; the
warrior raises his knife, changes his mind and carries the child out. Far away, Zandalor stands with
the white cat as a statue crashes down in front of them: the one that flew off when the dungeon
opened in the very first town. To be continued.

## Articles

Sites that closed link to their 2005 copy in the Internet Archive; unlinked ones were never saved.

- Interview with the developers, ReGames: what the
  intro means.
- [Walkthrough](https://web.archive.org/web/20060212194657/http://www.7wolf.ru:80/index.php?content=solutions&cdr_id=888&rvw_id=14496), Igroman,
  7WOLF, 2003-01-13.
- Review, Oleg Danilov, Domashniy PK #11,
  November 2002.
- [Review](https://web.archive.org/web/20051128120820/http://www.igromania.ru:80/articles/?DivineDivinity_62), Igromania: the most accurate.
- [Review](http://www.zelen.ru/games/game57-divine.htm), Zelen.ru, 2002-12-07: Diablo II again.
- [Review](https://jox.narod.ru/divine-r.htm), Jox.
- "Swords into ploughshares",
  KM.ru, 2002-11-06: the gameplay.
- [Kirill Pokrovsky interview](https://web.archive.org/web/20070309213543/http://ariafamily.h12.ru:80/publik/pokrovskij.htm/), RPGDot, translated
  by Stargazer, 2002-11-02: the game's composer.
- ["Move the couch?"](https://web.archive.org/web/20050503060727/http://www.game-exe.ru:80/offline/2001/75/14690/), Alexander Vershinin,
  Game.EXE, 2001-12-13.
- PlayGround.RU's description, 2002-12-23.

## Links

- [divine-divinity.by.ru](https://web.archive.org/web/20060101182330/http://divine-divinity.by.ru:80/), Toffee's Russian portal, and its
  [forum](https://web.archive.org/web/20051230164736/http://www.forumy.ru:80/divinedivinity/).
- [ogl.ru forum](https://web.archive.org/web/20050227103550/http://ogl.ru:80/pc/576/forum/), one of the first Russian forums about the game.
- [Larian Studios](https://larian.com/) and its
  [Divine Divinity page](https://web.archive.org/web/20060111073229/http://www.larian.com:80/Site/english/divinity/english.html).
- [dvor.newmail.ru](https://web.archive.org/web/20050307175436/http://www.dvor.newmail.ru:80/divinedivinity.html): articles, not all accurate.
- [balkarto.narod.ru](https://balkarto.narod.ru/): V. Klubov's first fix for the pirated edition.
- [Kirill Pokrovsky](https://kirillpokrovsky.com/), who wrote the music of both Divinity games.
- [PlanetDivinity](https://web.archive.org/web/20060111041225/http://www.planetdivinity.com:80/): news, downloads, story, classes.
