---
title: "Aurelia Framework Stats Plugin"
description: "aurelia-stats: an Aurelia Framework plugin for debugging binding issues and missing @computedFrom annotations."
date: "2016-04-20T02:18:21Z"
lastmod: "2016-04-20T02:20:35Z"
---

I would like to announce Aurelia Framework statistics plugin.

This plugin allow to debug binding issues and missing `@computedFrom(...)` annotations in applications built with Aurelia Framework.

Just run:

```shell
jspm install aurelia-stats --dev
```

And then activate plugin in `main.ts` or `main.js`:

```javascript
aurelia.use.plugin('aurelia-stats');
```

And include styles:

```html
<link rel="stylesheet" href="jspm_packages/github/sormy/aurelia-stats@1.0.1/aurelia-stats.css">
```

I'm looking for your feedbacks.

More details could be found on [project homepage](https://github.com/sormy/aurelia-stats)
