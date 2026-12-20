# MySite Coffee: Edge Delivery Services sample site

Sample site for the Edge Delivery Services learning path on [aemcq5tutorials.com](https://www.aemcq5tutorials.com/edge-delivery-services/).
MySite Coffee is a fictional roastery. The site starts from Adobe's [aem-boilerplate](https://github.com/adobe/aem-boilerplate) and grows one lesson at a time.

## Branches
| Branch | Lesson | Preview |
|---|---|---|
| `eds` | Latest state of the site | `https://eds--aemcq5tutorials--aahlawat.aem.page/` |
| `eds-04` | Create your first EDS site | `https://eds-04--aemcq5tutorials--aahlawat.aem.page/` |
| `eds-05` | Local development with the AEM CLI (brand colors) | `https://eds-05--aemcq5tutorials--aahlawat.aem.page/` |
| `eds-06` | Authoring basics: sections, blocks and metadata | `https://eds-06--aemcq5tutorials--aahlawat.aem.page/` |
| `eds-07` | Header, footer and navigation (branded footer) | `https://eds-07--aemcq5tutorials--aahlawat.aem.page/` |

All branches share the same content. Only the code differs.

## Run locally
```bash
npm install -g @adobe/aem-cli
aem up                                        # local code + previewed content
aem up --html-folder drafts --html-mount /    # offline: serve the sample pages in drafts/
```
`drafts/` holds the MySite Coffee pages as local HTML. It is listed in `.hlxignore`, so it is never served by the real site.

## Lint
```bash
npm install
npm run lint
```

## Documentation
- [Developer Tutorial](https://www.aem.live/developer/tutorial)
- [Anatomy of a Project](https://www.aem.live/developer/anatomy-of-a-project)
- [Markup, Sections, Blocks](https://www.aem.live/developer/markup-sections-blocks)
