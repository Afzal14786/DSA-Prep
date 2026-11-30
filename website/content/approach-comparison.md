# Comparing approaches

Some problems have several useful solutions. The aim is to understand why each works, what it costs, and which constraint makes one approach preferable.

## A practical reading order

1. Read the problem statement and constraints before looking at code. Constraints often rule out an otherwise correct slow approach.
2. For each approach, identify the central idea in one sentence. For example: “Sort the values, then use two pointers to move toward the target sum.”
3. Trace a small input by hand. Track what each variable means and how it changes after one iteration.
4. Check why the algorithm cannot miss a valid answer. This is the correctness argument; it should explain the key invariant or decision.
5. Compare time and extra space, then decide which trade-off fits the input limits.

## Reading complexity

If an input has $n$ elements, a single scan is usually $O(n)$. Sorting is usually $O(n \log n)$. A nested scan is often $O(n^2)$, though the exact count depends on its bounds. Auxiliary space counts additional memory, separate from the input itself.

Complexity notation describes growth as the input becomes large. Constants and lower-order terms are omitted: for example, $3n + 8$ grows as $O(n)$.

## What to compare

| Question | What to look for |
|---|---|
| What is the core idea? | The data structure, invariant, recurrence, or greedy choice doing the work |
| Why is it correct? | A short argument that covers initialization, each step, and the final result |
| What does it cost? | Time and auxiliary space in terms of the input size |
| When is it useful? | The constraint, input property, or repeated-query pattern that favors it |
| What is the trade-off? | Simpler code, lower memory, faster queries, or a better asymptotic bound |

The source code remains the reference implementation. Explanations on these pages add context around it and should never silently replace the archived solution.
