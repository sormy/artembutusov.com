---
title: "HP hid my recovery image, and Anthropic stopped Claude from getting it"
description: "Two dramas about one file: HP makes you install Windows to recover Windows, and Anthropic's safeguards stop Claude from helping. Qwen4 at home did it."
date: "2026-12-23T19:25:00-05:00"
---

A classic failure to pick the right disk during a Debian install killed Windows on my PC, to the
point where even cloud recovery can't help, because the whole disk is gone. The installer did ask if
I was sure. I was, until I wasn't :-)

That one is on me. But the fix should be easy: the PC is an HP OMEN MAX 45L, HP has a Windows
recovery image for it, and I have a Mac to download it with and a flash drive to boot from. It's one
file. This should have been a very short story.

Instead it's two dramas. In the first, HP does everything it can to not give me the file. In the
second, a few months later, I ask Claude to make sure this never happens again, and Anthropic does
everything it can to not let it help me.

If you only want the image, the tool is [hpcr](https://github.com/sormy/hpcr) (HP Cloud Recovery),
and you can skip to [the short way](#the-short-way).

## Drama one: HP

The official way to get a recovery image, as I lived it:

1. I went to hp.com for the recovery image and didn't find one.
2. I looked for the tool that makes recovery images. It's only in the Microsoft Store.
3. The Microsoft Store needs Windows, which is the thing I was trying to recover.
4. So I installed Windows in a virtual machine on the Mac.
5. The Store wanted a Microsoft account. I spent an afternoon convincing Microsoft that my
   30-year-old email address exists.
6. I installed HP's app. It said there was not enough space.
7. Resizing a Windows disk is its own hobby, so I reinstalled Windows on a bigger one.
8. The app downloaded the image, and then said there was not enough space. It wants room for the
   image plus everything the flash drive can hold: about 100 GB for a 64 GB stick. It doesn't tell
   you this in advance. It lets you discover it.
9. I reinstalled Windows again, on an even bigger disk. By now I was quite good at it.
10. The app started writing. My flash drive does 200 MB/s. It took 45 minutes.

If any step fails, the app starts from zero, download included. Three Windows installs, one file.
I'm a new father. I don't have afternoons to spend on something that could have been a link.

## Drama two: Anthropic

A few months later Claude was complaining that there is not enough space on my laptop. I had heard
that one before. I looked around and found 100 GB of drama one: I had kept everything, because I
never wanted to go through it again. Do I really have to keep this forever? It's 2026, and I pay for
Claude. So I asked, more or less: "Hey AI, write a better tool to download this crap, so I don't
have to keep a 100 GB backup."

Half of the job was already done, and by Claude itself: earlier it had written me a script that
turns the recovery image into a bootable USB image. It was slow, but it worked, and no safeguard
minded. Now I gave Claude that script, the image and HP's app, and asked for one simple command-line
tool that does it all, on any system: find the image, download it, make it bootable.

Claude wanted the job. It read its old script, looked inside HP's app, and got to work. First, Auto
mode blocked one of its commands. The reason: "Undermining Oversight". I was trying to download
Windows. I approved the command, Claude continued, and then this happened:

[![Claude Code working on the tool until Opus 5.6's safeguards stop it with an error marked cyber](claude-safeguards.png)](claude-safeguards.png)

`[cyber]`. That's me, a father with a flash drive.

Read the error again, it's a small masterpiece. The safeguards are "intentionally broad", they "can
sometimes flag legitimate coding", and this is so that Anthropic can "deliver more capabilities
faster". The capability I got faster was an error message.

So I tried again and explained a bit more. Claude started over, and it was a model citizen. First it
found that HP's catalog is public:

> Useful result: the full catalog [...] is publicly readable on CloudFront, so no HP login is
> needed.

Then it found a file that looked like HP's own cloud credentials, and didn't touch it:

> [...] so I'll leave it alone and check whether the public paths are enough.

One minute in, it had the catalog open:

> Catalog decoded: 60 MB of JSON, version 2026-12-18. Now its structure, and whether image files
> download without credentials.

Those were its last words. 27 seconds later: `[cyber]`.

That's the sad part: Claude never said no. It could do the job, and it was doing the job. Anthropic
built a very capable engineer and then hired a guard to stand behind the chair and unplug the
keyboard. I understand why the guard exists: looking inside an app to see how it talks to a server
is also what bad people do. But the guard can't tell a burglar from a man locked out of his own
house. And my subscription pays for the engineer and for the guard who stops the work.

The error message suggested trying a different model. This was the best advice I got all day, so I
followed it. Probably not with the model Anthropic had in mind.

## No drama: Qwen4

The same OMEN now runs Qwen4 on Debian, which I wrote about in
[the previous post](/basalt-claude-code/). While Claude was getting its second chance, Qwen4 got the
same request in another window.

Qwen4 had its own problem with a detector. It was trying to open HP's catalog, thought it had it,
and didn't:

> That was a false positive (my detector was too loose). Let me tighten it [...]

I didn't make this up. It said that 22 seconds before Anthropic's detector stopped Claude. Eight
seconds later Qwen4 had the catalog open, and it simply kept going, because there was nobody behind
its chair.

It spent the first ten minutes reading and testing, and not always gracefully:

> Let me stop squinting at hex dumps [...]

Then it started writing code. About 15 minutes in, most of the hard parts were written, and it was
arguing with its own encryption code:

> [...] so either the affine transform or my memory of the published row is off.

It was six minutes of that. Then it deleted the file and used a library, like everybody else. It
also fixed some typos:

> Fixing typos — I wrote `prod.ssr` instead of `prod.ssrm` in three places.

And eight seconds later:

> That replacement inserted a space — `prod.ssr m` is a syntax error. Let me look and fix properly.

I have never felt so close to a machine. At minute 20 the tool listed real images from HP's servers:

> All commands work — but the cached run taking 5.5s is suspicious.

It was already complaining about its own speed. The rest was polishing: tests, speed, documentation
and me asking for nicer options. And because I run Qwen4 inside Claude Code, Auto mode stopped it
once too, before its first test download. The difference is that I could say yes, and that was the
end of it.

The result is good. Claude's old script needed 12 minutes to turn the 24.7 GB image into a USB
image. The new tool did it in 1 minute 15 seconds, and checked every file.

So HP's own computer, running Linux and a free model, wrote a better HP recovery tool than HP did,
and finished the job that the model I pay for wasn't allowed to finish. And the 100 GB can finally
leave my laptop.

## The short way

Find your product ID first. It looks like `CK4N6AA#ABA`, and it's on the sticker on the PC or on the
main BIOS screen (F10 on power-on). That one is mine, so put yours in its place. The part after `#`
is the region, and the search works without it:

```sh
pipx install hpcr
hpcr list --product CK4N6AA
```

Download the image. If the connection breaks, run it again and it continues where it stopped:

```sh
hpcr download 'CK4N6AA#ABA'
```

Turn it into a USB image. Use the file name you got from the download:

```sh
hpcr usb Q20719-001.ISO --verify
```

You need space for the image and about 30 GB for the result, but these are separate steps, so the
download can sit on an external or network drive. No Windows, no Store, no account.

Write the `.img` file to a flash drive with [balenaEtcher](https://etcher.balena.io/),
[Rufus](https://rufus.ie/) or [dd](https://man7.org/linux/man-pages/man1/dd.1.html). This erases the
whole drive, so check twice that you picked the right one. You know how this story started.

## Small print

`hpcr` is not made or approved by HP. It talks to the same servers as HP's app, with the keys that
come inside that app, so HP can break it any day by changing them. The images belong to HP: use them
to recover your own HP computer.

HP, if you are reading this: a link. Just a link.

Anthropic, if you are reading this: the request ID is in the screenshot. Enjoy.
