# CholeraFlow website

The source for the CholeraFlow project website, published with GitHub Pages.
The site is static HTML; it has no build step or runtime dependencies.

The CLI section links to dedicated beginner setup guides for Java 21,
Nextflow 24.10.5, Python 3.11, and Bactopia 4.0.0 in `guides/`.
The in-depth database guide explains optional ResFinder, VirulenceFinder, and
cgMLST setup, and includes a command planner; optional databases remain local
and are not stored in this website repository.
The homepage also embeds the synthetic report example at
`examples/reports/outbreak_report.html`; it is demonstration data only.
The homepage credits CholeraFlow as a PHA4GE project and acknowledges the
collaboration with Africa CDC, CholGen, WHO, and global experts.

## Preview locally

Open `index.html` in a browser, or serve the repository root:

```bash
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

## Publish with GitHub Pages

In the repository settings, open **Pages**, select **Deploy from a branch**,
choose the `main` branch and `/ (root)` folder, then save. GitHub Pages will
publish `index.html` at the repository's Pages URL.

The CLI instructions describe the CholeraFlow pipeline hosted at
<https://github.com/pha4ge/CholeraFlow>. The desktop applications are planned;
this site does not offer downloads or promise a release date.
