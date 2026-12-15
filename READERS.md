# Publishing and reader follow-up

The canonical site is [www.djuleayo.com](https://www.djuleayo.com/). A redirect for bare-domain article paths must be configured at the provider that serves the bare domain. Hugo never receives those requests.

## Contact and subscriptions

Set `params.contactEmail` in `hugo.toml` only for an address you want in public HTML. Leaving it empty uses the LinkedIn profile in the social links.

[Posts RSS](https://www.djuleayo.com/posts/index.xml) is the source for email updates. By default readers subscribe through their own Feedrabbit account. The site stores no subscriber addresses. Set `params.newsletterURL` to a public signup page to use a different provider. Keep credentials out of this file and the site configuration.

## Connecting an article

Use the front matter in `content/posts/non-invasive-shared-brain-matter/index.md` as an example.

- `nextSteps` adds related links below the article. Use an existing event name when linking to the same destination.
- `hackerNewsID` is the numeric item ID of an existing discussion. Omit it on other posts.
- Set `disableComments = true` to omit Disqus on a post. The default embed loads on request and uses the canonical article URL. Preserve that URL when revising a post.
- `images` selects a 1200 × 630 preview from `static/share/`. Update it separately if the headline changes.

## Measurement

In [Plausible](https://plausible.io/docs/custom-event-goals), check which custom goals are active for `djuleayo.com`. Create any missing goals you want to follow using these exact event names.

| What happened | Events |
| --- | --- |
| Followed a reading or project link | `Open essay`, `Open search`, `Open Compass`, `Open TMR`, `Open PIM` |
| Interacted with an example | `Search used`, `Collection edited`, `Ranking changed`, `Play Worker Studio`, `Play graph video` |
| Opened a discussion or requested comments | `HN discussion`, `Load comments` |
| Followed a contact or subscription link | `Contact`, `Social profile`, `RSS`, `Email signup` |

Each event fires at most once per document load. A click on an email or contact link records intent only. Confirmed signups, replies and comments must be checked with their respective services. The site sends no search terms or selected items as event properties.

For a quick check, build with `hugo --printPathWarnings`. Check both feeds for the latest post and follow its links to the demo and discussion. Local Hugo previews omit analytics and Disqus.
