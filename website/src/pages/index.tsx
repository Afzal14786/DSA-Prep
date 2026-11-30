import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import styles from './index.module.css';

const topics = [
  {name: 'Arrays', detail: 'Indexing, windows, prefix sums', to: '/learn/arrays'},
  {name: 'Graphs', detail: 'Traversal, paths, connectivity', to: '/learn/graph'},
  {name: 'Dynamic programming', detail: 'States, transitions, optimization', to: '/learn/dp'},
  {name: 'Trees', detail: 'Traversal, search, structure', to: '/learn/tree'},
  {name: 'Sorting', detail: 'Ordering and selection methods', to: '/learn/sorting'},
  {name: 'LeetCode archive', detail: 'Problems and implementations by month', to: '/learn/leetcode'},
];

function BranchDiagram(): ReactNode {
  return (
    <div className={styles.diagram} aria-label="A Two Sum problem branching into three solution approaches">
      <div className={styles.diagramTop}>
        <span className={styles.diagramTitle}>One problem, three approaches</span>
        <span className={styles.problemTag}>Two Sum</span>
      </div>
      <div className={styles.problemNode}>
        <span className={styles.nodeGlyph} aria-hidden="true"><i /><i /><i /></span>
        <span><strong>Find two values</strong><small>that add up to the target</small></span>
      </div>
      <div className={styles.branchArea}>
        <svg className={styles.branchLines} viewBox="0 0 96 180" preserveAspectRatio="none" aria-hidden="true">
          <path className={styles.branchBase} d="M2 0v22c0 9 8 15 18 15h23c10 0 16 5 16 15v76c0 9 6 15 16 15h20" />
          <path className={styles.branchAnimated} d="M2 0v22c0 9 8 15 18 15h23c10 0 16 5 16 15v76c0 9 6 15 16 15h20" />
          <path className={styles.branchBase} d="M2 0v90h93" />
          <path className={styles.branchAnimated} d="M2 0v90h93" />
          <path className={styles.branchBase} d="M2 0v158h93" />
          <path className={styles.branchAnimated} d="M2 0v158h93" />
        </svg>
        <div className={styles.approachList}>
          <div className={styles.approachRow}>
            <span className={styles.approachLetter}>A</span>
            <span className={styles.approachText}><strong>Check every pair</strong><small>Direct, quadratic scan</small></span>
            <code>O(n²)</code>
          </div>
          <div className={styles.approachRow}>
            <span className={styles.approachLetter}>B</span>
            <span className={styles.approachText}><strong>Sort, then scan</strong><small>Two pointers on ordered values</small></span>
            <code>O(n log n)</code>
          </div>
          <div className={`${styles.approachRow} ${styles.bestApproach}`}>
            <span className={styles.approachLetter}>C</span>
            <span className={styles.approachText}><strong>Track complements</strong><small>Hash map lookup as you go</small></span>
            <code>O(n)</code>
          </div>
        </div>
      </div>
      <div className={styles.diagramFoot}><span className={styles.statusDot} /> Compare the trade-offs, then choose for the constraints.</div>
    </div>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout
      title="DSA Archive"
      description="A C++ data structures and algorithms archive with multiple approaches to learn from."
    >
      <main>
        <section className={styles.hero}>
          <div className={styles.heroInner}>
            <div className={styles.heroCopy}>
              <h1>One problem.<br /><span>More than one way.</span></h1>
              <p className={styles.lede}>A C++ problem-solving archive built around the reasoning behind each approach: how it works, what it costs, and when it fits.</p>
              <div className={styles.actions}>
                <Link className={styles.primaryAction} to="/explore">Browse solutions <span aria-hidden="true">→</span></Link>
                <Link className={styles.secondaryAction} to="/learn/archive-overview">Explore topic guides</Link>
              </div>
              <div className={styles.proofLine}>
                <span className={styles.proofMark} aria-hidden="true">C++</span>
                <span>Original source files stay one click away.</span>
              </div>
            </div>
            <BranchDiagram />
          </div>
        </section>

        <section className={styles.section} aria-labelledby="topics-heading">
          <div className={styles.sectionHeading}>
            <div><h2 id="topics-heading">Find your next topic</h2><p>Follow a concept into the problems and implementations where it appears.</p></div>
            <Link to="/learn/archive-overview" className={styles.allTopics}>All topic guides <span aria-hidden="true">↗</span></Link>
          </div>
          <nav className={styles.topicList} aria-label="Popular topics">
            {topics.map((topic) => (
              <Link key={topic.name} to={topic.to} className={styles.topicLink}>
                <span className={styles.topicCopy}><strong>{topic.name}</strong><small>{topic.detail}</small></span>
                <span className={styles.topicArrow} aria-hidden="true">↗</span>
              </Link>
            ))}
          </nav>
        </section>

        <section className={styles.readingSection}>
          <div className={styles.readingIntro}><h2>Understand the choice, not just the answer.</h2><p>Compare the idea, correctness, complexity, and trade-offs for each approach. Then open the original C++ file to see it in context.</p></div>
          <div className={styles.readingLinks}>
            <Link to="/learn/guides/approach-comparison"><strong>How to compare approaches</strong><span aria-hidden="true">↗</span></Link>
            <Link to="/learn/guides/writing-a-solution"><strong>Add a problem to the archive</strong><span aria-hidden="true">↗</span></Link>
          </div>
        </section>
      </main>
    </Layout>
  );
}
