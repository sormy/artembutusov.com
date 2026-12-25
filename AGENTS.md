# Working on artembutusov.com

Read [README.md](README.md) first: how the site works, the post format, preview and settings.

## Writing posts

A post is a story told by one person to another: what I had, what I wanted, what I did, how it
turned out.

Most posts are notes to myself that might interest someone else. Write down what I'd need to do it
again, and enough context for a stranger to follow.

- **True.** Never invent events, feelings, numbers or results. If a fact is missing, ask me.
- **Simple.** Short sentences, everyday words. Explain a technical term or drop it.
- **Human.** First person, "I" and "you", a calm and friendly tone. Not a manual, not an ad.
- **Plain.** No metaphors, drama or slogans.
- **Compact.** Every sentence tells the reader something new. Cut side topics, repetition and
  summaries of what was just said.
- **Humor only when I ask for it.** Keep it dry and short, never at the cost of a fact, a command or
  a warning.
- **Open with the why**, in a paragraph or two, before any requirements or commands.
- **Introduce each command block** with a sentence or two on why it's needed.
- **Tell the story in prose.** Lists are for things to gather or compare.
- **Put links on the words they belong to**, not in a pile after the paragraph.

## Editing posts

- Commands, configs, paths and versions are facts: don't change them while polishing prose. If one
  looks wrong, tell me.
- Don't hardcode versions that go stale in commands people will copy. Look up the latest one, or use
  a path without a version, and say in the prose which version I used.
- Keep instructions generic: no IP addresses, user names or home paths of mine. A name the reader
  must replace appears once, and the text says so.
- Keep warnings about security and data loss, however short the post gets.
- Keep the file name and `date`. Update `description` when the story changes; under 160 characters.
- Wrap prose at 100 columns.

## Before you finish

- Read the post from top to bottom as someone who has never seen it.
- `hugo --minify -d /tmp/site` must build without errors or warnings.
- Don't commit or push unless I ask.
