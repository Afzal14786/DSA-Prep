# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Docusaurus with React/MDX for interactive lessons, published as a static site with GitHub Pages.

## Users

- Primary: people learning data structures and algorithms in C++, including learners practicing LeetCode-style and interview problems.
- Admin and author: the repository owner, who adds problems and compares multiple approaches while studying.

## Product Purpose

Turn the existing C++ DSA repository into an easy-to-navigate interactive learning site. Readers should be able to understand a problem, compare its approaches, explore a visual explanation when one helps, and open the original C++ source. Success means the site makes the archive easier to learn from while preserving every existing source, note, and asset.

## Positioning

The archive's defining feature is that a problem can include multiple approaches in one place. The learning experience should explain their ideas and trade-offs while keeping the original C++ code accessible as the reference.

## Operating Context

- The repository is a topic-organized C++ DSA study archive with concept READMEs, implementations, and a large LeetCode collection.
- The owner regularly solves problems and needs a low-friction way to document a problem and each approach.
- Visitors need to move between learning paths, topic guides, problem pages, and source files.
- The repository owner wants GitHub, LeetCode, Codeforces, CodeChef, AtCoder, portfolio, and email links in the footer. The owner approved visible placeholder destinations for links not yet supplied.
- The interactive site is being built in `website/`; generated docs and solution indexes are derived from the root README and C++ files.

## Capabilities and Constraints

- Preserve all existing C++ files, README content, and assets as the authoritative source material.
- Add explanations around existing notes without deleting, replacing, or silently rewriting current README content.
- Make the site searchable and straightforward to navigate across the complete archive.
- Support multiple approaches per problem, including explanation and complexity information.
- Render mathematical notation as formatted equations and verify it does not overflow or degrade on small screens.
- Use illustrations only when they explain a relevant concept; icons must communicate a clear action or category.
- The owner has approved starting implementation after agreeing to the product direction and additive explanation rule.

## Brand Commitments

- The owner wants a clean, modern reading experience and familiar, legible typography.
- Avoid fuzzy visual treatments, irrelevant icons or illustrations, unfamiliar theme conventions, and weak hierarchy.
- Highlight key ideas and information clearly.
- Use a clean, modern glass treatment inspired by macOS, with crisp alignment, Inter for reading, and JetBrains Mono for code. Keep the blue palette, optional dark mode, and high contrast; blur should clarify actual surface layers rather than decorate the page.
- Use purposeful motion to demonstrate algorithm relationships, keep content visible by default, and honor reduced-motion preferences.
- Use a custom DSA mark for site identity. Profile links use their recognizable brand SVG marks, each paired with a clear label.
- Use diagrams only where they clarify a DSA idea; functional controls use clear labels and a consistent icon style.

## Evidence on Hand

- Existing C++ implementations, multiple-approach problem files, topic explanations, README code indexes, and local SVG/bitmap illustrations in this repository.
- The owner supplied the public footer profile links and contact address; they are centralized in `website/src/data/profileLinks.ts`.
- No testimonials, usage metrics, or other promotional claims have been supplied.

## Product Principles

1. Preserve the source archive and keep its C++ code easy to reach.
2. Teach the reasoning and trade-offs behind each approach.
3. Make the full collection easy to search and navigate.
4. Use visual and mathematical explanations to clarify actual DSA concepts.
5. Keep the author's process for adding a new problem simple and repeatable.
