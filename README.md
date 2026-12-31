# Light Reading

*Light reading. Deep research.*

A reading layout for VS Code’s built-in Markdown Preview. Paragraphs stay in a centered column. A table, code listing, figure or equation can use the extra space on either side.

![VS Code’s default Markdown Preview on the left and Light Reading on the right. Light Reading centers the title and narrows the text column in both light and dark themes.](examples/bilingual.png)

Each pair shows the same Markdown file at the same window size, with the default preview on the left and Light Reading on the right. The screenshots use Light Modern and Dark Modern on Linux. Fonts vary by system.

## Try it

Open a Markdown file and run **Markdown: Open Preview** with `Ctrl+Shift+V` on Windows or Linux, or `⌘⇧V` on macOS. For a split view, run **Markdown: Open Preview to the Side**.

The [English](examples/einstein.md) and [bilingual](examples/einstein.zh-CN.md) examples explore how Einstein synchronized two clocks in [his 1905 paper](https://fourmilab.ch/etexts/einstein/specrel/specrel.pdf#page=3). Both use the same line height.

## Reading layout

The default text column is 600 px wide, with up to 800 px for wider material. The column contracts in a split editor. Wide tables can scroll horizontally. A heading immediately above a table becomes its title. An italic paragraph immediately below a standalone image becomes its caption.

The extension styles the classic preview on screen. Source editing, the separate Markdown Editor, notebooks and high contrast themes keep their own styles. There are no bundled fonts or runtime dependencies.

## Typography

Search Settings for `@ext:XWIlluDelu.light-reading`. All settings are optional. Empty font fields use the defaults below.

| Setting | Default | Description |
| --- | --- | --- |
| `lightReading.fontFamily` | System font | Body and tables |
| `lightReading.headingFontFamily` | Body font | Section and document headings |
| `lightReading.codeFontFamily` | Editor font | Inline code and code blocks |
| `lightReading.fontSize` | 16 | Body size in pixels |
| `lightReading.lineHeight` | 1.625 | Body line height as a multiple of font size |
| `lightReading.contentWidth` | 600 | Maximum paragraph width in pixels |

## Colors

The preview uses your theme’s foreground, background and code block colors. Links are dark blue on light themes and light blue on dark themes. On hover or keyboard focus, links keep their color and gain an underline.

Use `workbench.colorCustomizations` to override `lightReading.link` or `lightReading.linkHover`. The other color IDs are `lightReading.background`, `lightReading.foreground`, `lightReading.heading`, `lightReading.muted`, `lightReading.panel`, `lightReading.rule` and `lightReading.accent` (table row hover). Remove an entry to restore its default.

## Example settings

This example uses Lato for body text, Adwaita Sans for headings, Noto Sans CJK SC for Simplified Chinese and Maple Mono for code. The fonts apply across themes. The two shades of ultramarine apply only to links in Light Modern and Dark Modern.

Choose fonts installed on your system. If your user `settings.json` already contains `workbench.colorCustomizations`, merge the link colors into the corresponding theme entries.

```json
{
  "lightReading.fontFamily": "Lato, Noto Sans CJK SC, sans-serif",
  "lightReading.headingFontFamily": "Adwaita Sans, Noto Sans CJK SC, sans-serif",
  "lightReading.codeFontFamily": "Maple Mono NF CN, monospace",
  "workbench.colorCustomizations": {
    "[Light Modern]": {
      "lightReading.link": "#323DA4"
    },
    "[Dark Modern]": {
      "lightReading.link": "#97AAF3"
    }
  }
}
```

## Build

With Node.js 22 or later, run `npm test` and `npm run package`. The packaging command fetches the pinned VS Code packaging tool through npm. In VS Code, use **Extensions: Install from VSIX...** to install the resulting file.

## License

The original code, icon and documentation are offered under [CC0 1.0](LICENSE). The reading notes quote the [Fourmilab public-domain edition](https://fourmilab.ch/etexts/einstein/specrel/specrel.pdf#page=24). The station example and numerical illustration are commentary.
