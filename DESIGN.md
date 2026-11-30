---
name: DSA Archive
description: A clear C++ learning archive with a restrained, layered glass interface.
colors:
  primary: "#205EA8"
  primary-dark: "#174B86"
  primary-wash: "#EAF2FC"
  ink: "#172334"
  muted: "#4D5C70"
  paper: "#F2F5FA"
  surface: "#FFFFFF"
  line: "#DFE5EE"
  line-strong: "#BEC9D8"
  glass: "rgb(255 255 255 / 67%)"
  glass-strong: "rgb(255 255 255 / 90%)"
  glass-border: "rgb(148 164 186 / 38%)"
  dark-ink: "#EDF2F9"
  dark-muted: "#BAC5D3"
  dark-paper: "#141B26"
  dark-surface: "#10151E"
  dark-line: "#293545"
  dark-blue: "#8BBAF1"
typography:
  display:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(3.25rem, 5.5vw, 5.25rem)"
    fontWeight: 680
    lineHeight: 1.04
    letterSpacing: "-0.052em"
  body:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.68
  title:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.8rem, 3.2vw, 2.45rem)"
    fontWeight: 660
    lineHeight: 1.15
  code:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.84em"
    fontWeight: 400
rounded:
  control: "10px"
  button: "12px"
  panel: "18px"
  feature: "24px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "#FFFFFF"
    rounded: "{rounded.button}"
    padding: "0 19px"
    height: "50px"
  button-secondary:
    backgroundColor: "{colors.glass}"
    textColor: "{colors.ink}"
    rounded: "{rounded.button}"
    padding: "0 19px"
    height: "50px"
  search-input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0 12px"
    height: "46px"
---

# Design System: DSA Archive

## Overview

**Creative North Star: The Approach Archive.**

The site presents problem solving as a set of connected choices. A problem branches into approaches; each path carries an idea, a cost, and a trade-off. The custom DSA mark echoes that branching structure. The interface gives this mechanism room through clear reading type, steady alignment, and a quiet blue accent.

The surface takes its material cue from macOS: translucent layers, fine borders, soft depth, and generous spacing. Glass belongs on the sticky navigation and interactive work panels, where it separates active tools from the page beneath them. Reading surfaces remain crisp and high contrast. Motion draws the approach branches once and respects reduced-motion preferences.

**Key characteristics:**
- Inter leads headings and explanations; JetBrains Mono is reserved for code, paths, and complexity.
- Blue identifies actions, selected states, links, and the branching algorithm diagram.
- Frosted surfaces use a visible border and a solid fallback; blur never carries text contrast.
- The custom DSA mark and recognizable profile SVGs give the archive a consistent identity.
- Original README notes and C++ source files remain directly reachable.

## Colors

### Light palette
- **Archive blue** (`{colors.primary}`): primary actions and selected states.
- **Deep blue** (`{colors.primary-dark}`): links and hover emphasis.
- **Blue wash** (`{colors.primary-wash}`): quiet selection and diagram emphasis.
- **Ink** (`{colors.ink}`): primary text.
- **Slate** (`{colors.muted}`): supporting text and metadata.
- **Cool paper** (`{colors.paper}`): page background and secondary surfaces.
- **White** (`{colors.surface}`): reading and code surfaces.
- **Fine line** (`{colors.line}`) and **control line** (`{colors.line-strong}`): separation and inputs.
- **Glass** (`{colors.glass}`) and **strong glass** (`{colors.glass-strong}`): translucent navigation and panels over page content.

### Dark palette
Dark mode keeps the same hierarchy with night paper and surfaces, brighter text, cool blue actions, and more opaque glass. The border remains visible against both dark and light backgrounds.

## Typography

**Display and reading:** Inter Variable, bundled locally with system sans-serif fallbacks.  
**Code and measurements:** JetBrains Mono, bundled locally.

Landing headings use tight but readable tracking and responsive sizing. Body copy uses 16px and 1.68 line height. Documentation paragraphs target a 65–75 character measure. Code, file paths, and complexity values use the mono face; monospace is not used as decoration.

## Layout

The home page shares a 1220px frame for the hero, a two-column approach diagram at wide sizes, a two-column topic index, and a quieter guide section. It collapses into one readable column on mobile. The solution browser uses one search and topic toolbar above a results list and source reader. On narrow screens the list comes before the source reader.

Documentation remains in Docusaurus's familiar navigation and reading structure. Article text is bounded to 75ch, while code and long equations can scroll horizontally without forcing the page wider.

## Material and depth

Use translucent white or night glass with `backdrop-filter` on the navbar and the solution workspace. Provide opaque surface backgrounds behind content as fallbacks. Borders define the glass edge; a soft, offset shadow separates the working panel from the page. Avoid halos, fuzzy glows, and glass on ordinary text blocks.

## Motion

The landing diagram has one authored animation: a blue stroke travels along the branches from the problem to its approaches. The line is visible in its completed state by default; reduced-motion users see a static complete diagram. Hover movement is small, functional, and removed when reduced motion is requested.

## Components

- **Primary action:** solid blue, white label, 50px minimum height.
- **Secondary action:** bordered translucent surface with clear ink text.
- **Topic row:** title and description with a quiet directional affordance, separated by a fine rule.
- **Solution result:** title and source path in a large, full-width hit area; the selected row uses a pale blue surface.
- **Code reader:** file topic and title, original GitHub destination, and a labeled copy action above the scrollable C++ source.
- **Profile links:** labeled links for GitHub, LeetCode, Codeforces, CodeChef, AtCoder, portfolio, and email, with the matching SVG mark.
- **Math:** KaTeX display expressions scroll horizontally on narrow screens rather than breaking their layout.

## Accessibility and states

Maintain at least 4.5:1 contrast for body copy and controls. Provide a visible keyboard focus outline. Search, topic selection, copy, source, loading, error, and empty states have direct labels and recovery guidance. Reduced motion disables the authored branch animation and nonessential transitions.

## Avoid

- Decorative blur, low-contrast glass, neon glow, or fuzzy shadows.
- Irrelevant illustrations, mismatched icons, and emoji used as icons.
- Repeated same-size promotional cards or crowded content grids.
- Gradient text, novelty type, and monospace used only to signal “technical.”
- Rewriting or removing the README and C++ source material.
