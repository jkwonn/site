# Adding a post

Create a new `.md` file directly in either folder:

- `src/posts/daily/` → **Daily**
- `src/posts/writing/` → **Writing**

The folder chooses the tab. No category field or registration step is needed.
The local preview updates when you save; publishing still requires deployment.

Start with this content (or copy `docs/post-template.md` into either folder):

```markdown
---
title: A new post
date: 20261208
slug: a-new-post
---

Write your post here using Markdown.
```

- `title`: the title shown in the list and on the post.
- `date`: `YYYYMMDD` with no separators, e.g. `20261208`; lists sort newest first.
  Older `YYYY-MM-DD` dates are also accepted.
- `slug`: the URL name, e.g. `/thoughts/a-new-post`. Use a unique lowercase slug
  with hyphens across both folders. If omitted, the filename without `.md` is used.

Existing slugs and `/thoughts/…` links stay the same. You can move a post between
Daily and Writing without changing its URL. Both folders are included in RSS.
Writing stays blank until you add a post there. Keep templates and documentation
outside these two folders, since every `.md` file inside them becomes a post.
