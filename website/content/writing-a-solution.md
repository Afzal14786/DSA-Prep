# Add a problem to the archive

Keep the repository files as the source of truth. The site regenerates its topic pages and C++ solution catalogue from the `README.md` and `.cpp` files whenever you start or build it.

## Record the problem

Add the C++ solution in the topic folder or LeetCode month where it belongs. Use a descriptive filename when the problem has no existing day-based naming convention. Keep the problem URL near the top of the file so the source remains traceable.

In the closest topic README, add a link to the solution in the relevant section or code index. Preserve existing notes and wording; add a new explanation alongside them when it improves understanding.

## Explain each approach

For every approach worth keeping, document:

- **Idea:** the key observation or data structure.
- **Steps:** how the algorithm transforms the input and reaches an answer.
- **Correctness:** why the choices made by the algorithm cannot miss a valid answer.
- **Complexity:** time and auxiliary space, with variables defined where they are ambiguous.
- **Trade-offs:** what this approach improves and what it costs compared with the alternatives.

Use a small trace when it makes state changes easier to follow. Add a diagram only when it clarifies a non-obvious structure or transition. Keep equations in standard Markdown math notation so the site can render them consistently.

## Preserve the reference

Do not replace an earlier approach just because a newer one is shorter or faster. Keep both when their trade-offs teach something. If an explanation needs correction, make the correction explicit and retain useful context instead of deleting the historical solution without a reason.

After editing a README or solution, run `npm start` from `website/` to see the regenerated version locally. The `npm run build` command also regenerates all site content before publication.
