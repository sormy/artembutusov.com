---
title: "The fastest lexer and parser for JavaScript aren't written in JavaScript"
description: "I went back to two tools I wrote in 2017, flex-js and lemon-js, and measured them against chevrotain, peggy, jison and other JavaScript parsers."
date: "2026-09-11T10:26:35-04:00"
---

If a program has to read a language, such as SQL, it usually does it in two steps. A lexer cuts the
text into tokens: words, numbers, signs. A parser takes the tokens and works out what you meant, or
tells you that you forgot a bracket.

In 2017 I wrote a tool for each step and then forgot about both, as one does.
[flex-js](https://github.com/sormy/flex-js) was a lexer that followed the rules of flex, a lexer
generator from 1987. [lemon-js](https://github.com/sormy/lemon-js) was a version of lemon, the
parser generator behind SQLite, that writes JavaScript instead of C.

Last week I went back to polish them with AI, and ended up rebuilding them with AI. You know how it
goes. Then I put the pair against the parsers people use in JavaScript today. The old tools won
every race.

## What changed in flex-js

The first flex-js was a JavaScript library that imitated flex. Meanwhile, flex itself has learned to
write languages other than C, such as Go. Somebody had already done the hard part, which is my
favorite kind of hard part.

So flex-js 2 doesn't imitate flex any more. It is flex, and I taught it to write JavaScript and
TypeScript.

Both tools work the same way. You describe your language in a grammar file, and the tool, a C
program, writes the JavaScript for you. It does that once, when you build your project, and then
stays home. The code it writes needs no other packages.

## Lexer and parser together

For the main test I took the 103 queries of TPC-DS, a standard SQL benchmark. They are long,
realistic queries. I compared my pair with [chevrotain](https://chevrotain.io), a popular parser
library, from raw text to the finished result:

| parser             | time    | memory | code   | minified | gzipped | grammar   | fuckery |
| ------------------ | ------- | ------ | ------ | -------- | ------- | --------- | ------- |
| lemon-js + flex-js | 2.4 ms  | 87 MB  | 182 KB | 81 KB    | 12 KB   | 160 lines | 0       |
| chevrotain         | 10.3 ms | 108 MB | 255 KB | 120 KB   | 33 KB   | 498 lines | 68      |

My pair is about four times faster, and a third of the size when gzipped. Both gave the same answers
on ten different counts, so nobody won by skipping the homework.

chevrotain has two moods here: about half its runs take near 10 ms and the rest near 21 ms. Both
parser tables show it in the good one.

Fuckery is the number of things you have to do by hand because the tool can't work them out. It
turns out you can count it. chevrotain needed 68:

- 62 numbers on calls, to tell apart repeated calls in the same rule;
- 3 hand-written checks that look ahead in the text;
- 1 keyword list put in a special order, because `IN` was hiding `INTERVAL`;
- 2 tokens renamed, because `<>` and `!=` can't share a name.

lemon needed none of that, only eight lines that say which operators go first.

Writing the TPC-DS grammar again for every other parser was never going to happen. For the rest I
used simpler SQL made by a script, 421 KB of it:

| parser              | time      | peak memory |
| ------------------- | --------- | ----------- |
| lemon-js + flex-js  | 10.3 ms   | 106 MB      |
| peggy 5.0.6         | 31.4 ms   | 113 MB      |
| chevrotain 13.2.0   | 35.0 ms   | 185 MB      |
| lezer 1.8.0         | 53.0 ms   | 177 MB      |
| jison 0.4.18        | 99.5 ms   | 227 MB      |
| nearley 2.20.1      | 197.6 ms  | 141 MB      |
| ohm-js 17.4.0       | 1651.8 ms | 2089 MB     |

Here too, every parser had to give the same answer before its time counted. The fastest parser in
the world is the one that gives up immediately.

Two results need an explanation. jison uses the same parsing method as lemon, but it records the
line and column of every token, whether or not anyone asked. ohm-js remembers the result of every
rule at every position in the text. It never forgets, and that costs two gigabytes.

## The lexer alone

Sometimes you only need tokens. I tested the lexers on three small languages: math-like expressions,
one made mostly of fixed words and signs, and SQL.

| lexer             | expressions | fixed words | SQL     |
| ----------------- | ----------- | ----------- | ------- |
| flex-js 2         | 2.0 ms      | 2.2 ms      | 6.4 ms  |
| chevrotain 13.2.0 | 2.4 ms      | 2.6 ms      | 6.9 ms  |
| flex-js 1.x       | 2.7 ms      | 3.0 ms      | 8.4 ms  |
| moo 0.5.3         | 5.1 ms      | 6.2 ms      | 16.0 ms |
| peggy 5.1.0       | 11.9 ms     | 14.5 ms     | 51.1 ms |

The lead over chevrotain is small here, 7 to 17 percent, but I'll take it. My old flex-js 1.x was
slower than chevrotain, so the title of this post would have been half wrong. And go easy on peggy:
it has no separate lexer, so it does a parser's work in a lexer's race.

## Why old wins

flex does its thinking ahead of time. It turns all your rules into one table of numbers. To read the
text, the generated lexer takes one character at a time and looks up the next step in the table.
That's the whole trick, and it was already old when JavaScript was born.

Most JavaScript lexers use regular expressions instead. The regular expression engine in Node is
excellent, but every call to it costs time, and a lexer calls it at least once for every token.
flex-js has a simple way to make those calls faster: it doesn't make them.

lemon does the same with grammar: one table, one lookup, next step. chevrotain has to walk through a
function for every level of the grammar, even when all it finds at the bottom is a single name.

## How I know it works

My biggest worry was that flex-js would be wrong in some rare case and I would find out years later,
probably from an angry stranger. But I had the original to compare with. The tests take one grammar,
generate a C lexer and a JavaScript lexer from it, and run both on the same text. The results must
be identical. The tests include several hundred random strings, five table formats, and both ASCII
and UTF-8 text.

Along the way I also found three bugs in flex itself, and fixed two of them in my copy. Even 1987
isn't perfect.

## Try it

This installs both tools:

```sh
npm i --save-dev flex-js @sormy/lemon-js
```

The README of each project has the details. To repeat my measurements, run `npm run bench` in the
lemon-js repository for the parsers and in flex-js for the lexers. For the TPC-DS table, set
`FLEX_JS_TABLES=-Cfe` first. My numbers come from a MacBook Pro with an M1 Max and Node 24.

The 2017 code is mine. The rebuild and the benchmarks I did with AI. The benchmarks needed a grammar
for each of the seven parsers, which is exactly the job I was never going to do on a weekend. So I
was right nine years ago. It just took a robot to prove it.
