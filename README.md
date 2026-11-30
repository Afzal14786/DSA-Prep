# DSA Revision and Practice

![DSA topics banner](./assets/DSA_Banner.jpg)

*A visual overview of the algorithms and data structures collected here.*


A C++ learning archive for data structures, algorithms, and problem solving. Topic folders contain concept notes, from-scratch implementations, and practice solutions. Some solution files intentionally keep more than one approach together so the approaches can be compared.

## Start here

- **Learn by topic:** use the topic guide links below, then follow its code index to the implementation or problem file.
- **Review problem solutions:** browse the [LeetCode monthly index](./leetcode/README.md).
- **Find a specific file:** topic guides provide code indexes for their C++ files, grouped by subfolder; nested guides index their own files. The code files are independent examples rather than one combined application.

## Topic guides

| Topic | Guide | What it covers |
|---|---|---|
| Arrays | [arrays](./arrays/README.md) | 1D and 2D arrays, vectors, and array problems |
| Backtracking | [backtraking](./backtraking/README.md) | N-Queens, Sudoku, subsets, permutations, and maze search |
| Bitwise | [bitwise](./bitwise/README.md) | Bit operations, masks, and bitwise practice problems |
| Divide and conquer | [divide_conquer](./divide_conquer/README.md) | Binary search, merge sort, quicksort, and related problems |
| Disjoint sets | [disjoints](./disjoints/README.md) · [DSU](./dsu/README.md) | Disjoint-set examples, union-find, and applications |
| Dynamic programming | [dp](./dp/README.md) | Knapsack, LCS, Catalan numbers, matrix-chain problems, and tree DP |
| Graphs | [graph](./graph/README.md) | Representations, traversal, shortest paths, spanning trees, and graph problems |
| Hashing | [hashing](./hashing/README.md) | Hash maps, sets, and frequency/prefix-sum problems |
| Heaps | [heap](./heap/README.md) | Heap operations, heap sort, and priority-queue problems |
| Linked lists | [linked_list](./linked_list/README.md) | Singly and doubly linked lists, operations, and matrix example |
| Matrices | [matrices](./matrices/README.md) | Special matrix representations and operations |
| Queues | [queue](./queue/README.md) | Queue implementations and queue-based problems |
| Recursion | [recursion](./recursion/README.md) | Recursive fundamentals and recursive problem solving |
| Segment trees | [segment_tree](./segment_tree/README.md) | Range queries, updates, and segment-tree problems |
| Sorting | [sorting](./sorting/README.md) | Comparison and non-comparison sorting algorithms |
| Stacks | [stack](./stack/README.md) | Stack implementations, conversions, and stack problems |
| DSA patterns | [dsa_patterns](./dsa_patterns/README.md) | Two-pointer and fast/slow-pointer patterns |
| Time and space complexity | [time_space_complexity](./time_space_complexity/README.md) | Complexity analysis and recurrence relations |
| Trees | [tree](./tree/README.md) | Binary trees, BSTs, AVL trees, traversal, and tree problems |
| Tries | [tries](./tries/README.md) | Trie implementation, prefix search, and word break |

## LeetCode solutions

The [LeetCode index](./leetcode/README.md) lists the monthly collections and links every solution file. Files named `dayN.cpp` include the problem link in the source where available; newer collections use descriptive problem filenames.

## Repository conventions

- Most code is C++ and uses standard-library containers and algorithms.
- A file with `main()` is generally a runnable demonstration. Many problem files instead provide a judge-style `Solution` class and are meant to be submitted with the platform's expected interface.
- Some files contain several alternative implementations of the same problem. This is intentional: compare the approaches in the same file and select the relevant implementation when using it on a judge.
- There is no single project-wide build or test command. Build or submit individual examples as appropriate for their format.

## Assets and attribution

Illustrations used by the topic notes are in [assets](./assets/). The collection is maintained as a personal study reference; see [LICENSE](./LICENSE) for repository licensing details.

## Interactive learning site

The Docusaurus site lives in [`website/`](./website/README.md). It generates its topic pages from the repository's `README.md` files and its solution catalogue from the existing `.cpp` files. Those repository files remain the content source of truth; edit them directly and the site refreshes the generated pages on the next start or build.

```sh
cd website
npm install
npm start
```

Explanations added for the site should build on the archived notes and keep their existing content intact. The separate author guide at `website/content/writing-a-solution.md` describes a repeatable way to document a new problem and its approaches.
