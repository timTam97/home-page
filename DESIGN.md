---
name: SimpleScripture product page
description: Words on the left, one phone on the right. For /simplescripture only.
colors:
  ground: "#ffffff"
  ground-dark: "#0e1613"
  field: "#eaf0ed"
  field-dark: "#18251f"
  ink: "#10201b"
  ink-dark: "#eef4f1"
  soft: "#3d4f48"
  soft-dark: "#aebfb7"
  line: "#d3ded8"
  line-dark: "#2b3b34"
  action: "#173f35"
  action-dark: "#d5e4dc"
  action-hover: "#0f2e26"
  action-hover-dark: "#ffffff"
  on-action: "#ffffff"
  on-action-dark: "#10201b"
  pine: "#173f35"
  on-pine: "#f3f8f5"
  on-pine-soft: "#c3d4cc"
  on-pine-line: "#3a5f54"
typography:
  display:
    fontFamily: "Hanken Grotesk"
    fontSize: "clamp(2.75rem, 1.2rem + 4.1vw, 4.75rem)"
    fontWeight: 700
    lineHeight: 1.03
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Hanken Grotesk"
    fontSize: "clamp(2rem, 1.35rem + 1.75vw, 3rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.028em"
  lede:
    fontFamily: "Hanken Grotesk"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.45
  feature-body:
    fontFamily: "Hanken Grotesk"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Hanken Grotesk"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.55
  brand:
    fontFamily: "Hanken Grotesk"
    fontSize: "1.1875rem"
    fontWeight: 600
    letterSpacing: "-0.01em"
  small:
    fontFamily: "Hanken Grotesk"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
  nav:
    fontFamily: "Hanken Grotesk"
    fontSize: "1rem"
    fontWeight: 500
  button:
    fontFamily: "Hanken Grotesk"
    fontSize: "1rem"
    fontWeight: 600
rounded:
  focus: "6px"
  pill: "99px"
spacing:
  bar: "64px"
  gutter-narrow: "20px"
  gutter: "24px"
  gutter-tablet: "48px"
  column-inset: "56px"
  section: "72px"
components:
  bar:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    height: "{spacing.bar}"
  nav-link:
    textColor: "{colors.soft}"
    typography: "{typography.nav}"
    padding: "10px 0"
  nav-link-hover:
    textColor: "{colors.ink}"
  button-download:
    backgroundColor: "{colors.action}"
    textColor: "{colors.on-action}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "10px 18px"
  button-download-hover:
    backgroundColor: "{colors.action-hover}"
  button-download-dark:
    backgroundColor: "{colors.action-dark}"
    textColor: "{colors.on-action-dark}"
  button-download-dark-hover:
    backgroundColor: "{colors.action-hover-dark}"
  stage:
    backgroundColor: "{colors.field}"
  stage-offline:
    backgroundColor: "{colors.pine}"
  close:
    backgroundColor: "{colors.pine}"
    textColor: "{colors.on-pine}"
  footer:
    backgroundColor: "{colors.pine}"
    textColor: "{colors.on-pine-soft}"
    typography: "{typography.small}"
---

# Design System: SimpleScripture product page

**Scope: `/simplescripture` only.** This system covers `pages/simplescripture.tsx` and `styles/SimpleScripture.module.css`. It is not the design system for timsam.au, and nothing else on the site should be restyled from it.

- The home page (`pages/index.tsx`) renders Notion content with `react-notion-x` and that library's own styles.
- Articles (`pages/[...name].tsx`) use Tailwind Typography's `prose` classes, with daisyUI outline badges for author and date.

## Overview

**Creative North Star: "The Facing Page"**

Words on the left, one phone on the right, like two facing pages of an open book. The phone stays pinned while the words scroll, and its screen changes to match what is being read. This is the standard app page played straight, kept simple and side by side. Things by Cultured Code and Apple's own app pages are the quality bar.

The page itself stays quiet: white ground, one pale sage half, one typeface and very little decoration. The app's own screens supply the detail. The one dramatic change is at the offline step, where the field behind the phone turns from sage to pine and the page on the phone stays as it was.

The page is light only for now, whatever the visitor's system setting. It declares `color-scheme: light only`, so Safari's Adaptive Dark Mode leaves it alone too. The dark version is complete but turned off. Setting `DARK_MODE` to `true` in `pages/simplescripture.tsx` makes the page follow the system setting again. Dark values in this document describe that version.

**Key Characteristics:**

- One pinned phone beside the words from 900px wide and 500px tall; a phone with each feature below that.
- The phone follows one verse down to one word, then pushes between places as iOS does. Nothing else on the page moves by itself.
- Large, tight headings and plain text in one family.
- Pine fills an area only for the offline moment and the close.
- Real, unedited app screenshots in drawn device frames.

## Colors

Green-tinted neutrals and one deep green. Tokens are custom properties on `.page`; the `-dark` values here are what the same property becomes when `DARK_MODE` is on and the system is dark.

### Primary

- **Pine** (`--pine`, #173f35): the field behind the phone at the offline step, the offline section on small screens, the close, the footer and the text selection. It is the same in light and dark.
- **Action** (`--action`, #173f35 light, #d5e4dc dark): the Download button. It matches pine in light and turns pale sage in dark so the button still stands out. Hover is #0f2e26 in light and #ffffff in dark.

### Neutral

- **Ground** (`--ground`, #ffffff light, #0e1613 dark): the page and the bar.
- **Sage Field** (`--field`, #eaf0ed light, #18251f dark): the half the phone stands on. From 900px it also fills the iPad section.
- **Ink** (`--ink`, #10201b light, #eef4f1 dark): headings, terms and the brand name.
- **Soft Ink** (`--soft`, #3d4f48 light, #aebfb7 dark): supporting text and navigation links.
- **Line** (`--line`, #d3ded8 light, #2b3b34 dark): hairlines in the bundled list from 900px.
- **On Action** (`--on-action`, #ffffff light, #10201b dark): the Download label.
- **On Pine** (`--on-pine`, #f3f8f5), **On Pine Soft** (`--on-pine-soft`, #c3d4cc) and **On Pine Line** (`--on-pine-line`, #3a5f54): headings and links, supporting text, and hairlines on pine. They are the same in light and dark.

The ground is also written as a literal in two other places: the `html` and `body` background for overscroll, and the two `theme-color` tags. Change all of them together.

### Named Rules

**The Pine Rule.** Pine fills an area only for the offline moment and the close, footer included. The Download button and text selection are the only small uses.

**The Gold Rule.** Gold belongs to the app icon. It is never a page color. Yellow inside a screenshot is the app's own and stays.

## Typography

**Font:** Hanken Grotesk, loaded with `next/font/google` (Latin subset), for everything on the page.

Headings are bold and tight; text is plain and generously sized. The only serif letters are the ones inside the app's screenshots.

### Hierarchy

- **Display** (700, 44px to 76px fluid, 1.03, -0.035em): the one `h1`.
- **Headline** (700, 32px to 48px fluid, 1.1, -0.028em): every section heading.
- **Lede** (400, 20px, 1.45, up to 30em): the sentence under the `h1`.
- **Feature body** (400, 20px, 1.5, up to 30em): text in the features and the iPad section.
- **Body** (400, 18px, 1.55): the offline text (up to 30em) and the story in the close (up to 34em). Terms in the bundled list and the GitHub link use 600.
- **Brand** (600, 19px, -0.01em): the name in the bar. It drops to 16px below 360px.
- **Small, Nav and Button** (16px at 400, 500 and 600): requirements, list details and the footer; bar links; Download.

Headings and bundled list terms use `text-wrap: balance`; paragraphs and list details use `text-wrap: pretty`. "iOS-native" in the `h1` never breaks at its hyphen. Nothing on the page is set smaller than 16px.

Apostrophes are curly. A dash in a sentence is a spaced en dash, with a no-break space before it so it never starts a line.

## Layout

**From 900px wide and 500px tall:** two equal columns. "From 900px" elsewhere in this document means both. The height keeps large iPhones in landscape on the stacked layout, where a phone that fits whole would be too small to read. Words sit left, centered vertically, with 56px between them and the column edge. The right column is one sticky stage, full height below the 64px bar. The outer gutter is `max(40px, (100vw - 1312px) / 2)`, so content stops at 1312px while the field and pine run to the window's edge.

The phone is as large as fits whole, up to 372px wide: `min(372px, (100svh - 64px - 72px) / 2.113)`. The hero, the offline step and the last feature are at least a full view tall; the other features are at least 68svh. The iPad section and the close keep the same two columns.

**Below 900px wide or 500px tall:** one column. The bar keeps only the brand and Download. The hero's phone stands on a 500px stage, and each feature has its own phone (300px wide) on a 460px stage. The stage crops the phone at the bottom, or at the top when the point of the screen is at its lower end (`data-keep="bottom"`). The first three feature phones start on the screen before their own and move on once, when 90% of the stage is in view (or it fills 90% of a window shorter than the stage). Search and Library stay still. The offline section becomes a full-width pine band.

**Gutters:** 24px by default, 20px below 360px, 48px from 640px.

**Rhythm:** sections open with 72px on small screens, and the close with 80px (112px from 900px). A heading is followed by 16px before its text (20px in the hero), then 28px to the badge or 32px to the bundled list. List rows have 13px above and below.

### Named Rules

**The One Phone Rule.** From 900px there is one phone, always on the right. A new feature adds a step on the left and a screen inside that phone, never a second phone or a row with the sides swapped.

## Elevation & Depth

The page is flat. Areas are separated by color: ground, field and pine. The bar is solid, with no shadow or border. Only the devices cast a shadow, because they are the only objects on the page.

### Shadow Vocabulary

- **Phone** (`0 30px 50px -18px rgb(9 28 22 / 0.42), 0 8px 16px -6px rgb(9 28 22 / 0.24)`): a soft, green-tinted shadow under the phone.
- **iPad** (`0 30px 50px -18px rgb(9 28 22 / 0.42)`): the larger layer only.
- **Metal edge** (phone: `inset 0 0 0 0.55cqw #56615c, inset 0 0 0 0.95cqw #1b211e`; iPad: `inset 0 0 0 0.3cqw #56615c`): the rim of the hardware.

## Shapes

There are two kinds of shape. Page areas are square-edged and run to the edge of the window. Objects are rounded like the hardware they show: the Download button is a pill (99px), and the devices follow Apple's proportions.

Device dimensions use container units (`cqw`), so a frame keeps its shape at any size. The phone has a 17.4cqw outer radius, a 2.6cqw bezel and a 14.8cqw screen radius. The iPad has a 5.4cqw outer radius, a 3.2cqw bezel and a 2.4cqw screen radius. Device bodies are #090c0b and the phone's island is #000000.

Borders appear only as 1px hairlines between rows of the bundled list.

## Components

### Bar

Slim, solid and always there. It is 64px tall, sticky, on ground. The app icon (36px) and name sit left. Three links and Download sit right, 32px apart. Links are soft ink and turn ink on hover over 0.2s; they are hidden below 900px. The brand is a link to the top, 44px tall.

### Download Button

The one drawn button: a pill with 10px 18px padding in the action color. The background changes on hover over 0.2s. Focus is a 3px outline in the action color, 4px away, and keeps the pill shape. Pressed, it dims to 0.6 at once and comes back over 0.25s.

### App Store Badge

Apple's own black badge artwork (168 by 56px), unaltered, in both light and dark. It appears in the hero and in the close. Pressed, it dims as Download does.

### Links

The story link is on-pine, 600, with a 1px underline 5px below the text that thickens to 2px on hover. Its padding makes it at least 44px tall without moving the text. Footer links are on-pine-soft and turn on-pine on hover over 0.2s. Apart from Download, focus is a 3px outline in the current text color, 4px away, with a 6px radius.

### Bundled List

A plain definition list of what comes with the app. Each row has a hairline above, a 600 term and a 16px detail in the supporting color. It has no icons, bullets or boxes.

### Phone

The signature component. A drawn iPhone frame holds a full screenshot (1206 by 2622) with the island drawn over it. In the pinned phone, all screens are stacked and each is `before`, `current` or `after`.

Each screen has an `enter` that says how it takes over from the one before. All of them use `cubic-bezier(0.32, 0.72, 0, 1)`. The push takes 0.7s each way; the other three take 0.6s and go back in 0.45s.

- **Verse** (reading to interlinear): the chapter clears, John 3:16 rises to the top of the page, and its Greek opens underneath it from the top down.
- **Sheet** (interlinear to word study): "loved" flashes system blue at 35% for 0.45s, as a tapped word does in the app. After 0.18s the page dims to 0.8 and the Strong's entry rises over it. On the stacked layout the word is cropped out, so the sheet doesn't wait.
- **Grow** (word study to Dictionary): the Dictionary page fades in inside the sheet's outline with its ἀγαπάω exactly over the sheet's, then grows to fill the screen. In the app, "Open in Dictionary" closes the sheet and switches to the Library instead.
- **Push** (Search and Library): the next screen slides in from 101% to the right while the old one moves 26% left and dims to 0.82 brightness.
- **Built from captures:** every moving piece is a real capture, cropped. A finished screen is always the whole capture. The crops and distances are percentages measured from the 1206 by 2622 files, so replacing the reading, interlinear, word study or Dictionary screenshot means measuring them again.
- **When:** a section keeps the phone until it has left the middle fifth of the window (40% to 60% down). By then the next section's text is in view, scrolling either way.
- **Offline:** the field turns pine over 0.7s on the same curve. The screenshot fades over 0.3s to the same page captured with no Wi-Fi and no mobile signal, so only the status bar changes.
- **Reduce Motion:** every screen fades in over the last one in 0.3s, with no flash or movement, and jumps within the page don't scroll smoothly.

### iPad

A drawn iPad frame holding the Dictionary screenshot. It runs off the bottom edge of its section at every width.

### Close and Footer

One pine area that ends the page. The app icon (96px), heading and badge sit left; Tim's story and the GitHub link sit right, aligned to the bottom. The footer continues on pine with no dividing line.

## Do's and Don'ts

### Do:

- **Do** keep words on the left and the one pinned phone on the right from 900px up.
- **Do** use real captures from the app, unedited, inside the drawn frames.
- **Do** describe each screenshot in its alt text by what it shows.
- **Do** start a screen's move from something already on the phone when the two share it, and use the iOS push when they don't. Fade over 0.3s with Reduce Motion.
- **Do** give every new color a light and a dark value, unless it sits on pine, so the dark version stays ready to use.
- **Do** keep the 900px by 500px breakpoint the same in `SIDE_BY_SIDE` and the stylesheet.

### Don't:

- **Don't** apply these tokens or components to the home page or articles.
- **Don't** fill any other section with pine; it marks the offline moment and the close.
- **Don't** use gold outside the app icon.
- **Don't** alternate the sides of text and phone, or set the features out as a grid of cards.
- **Don't** retouch, recolor or mock up a screenshot, or restyle scripture.
- **Don't** add shadows to anything but the devices.
- **Don't** animate the text, the sections or the iPad as they scroll in. The phone is the only thing that moves.
- **Don't** add a light and dark switch for visitors.
