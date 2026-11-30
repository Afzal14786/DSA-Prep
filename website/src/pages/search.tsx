import React, {useEffect, useMemo, useState} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './search.module.css';

type Solution = {path: string; title: string; section: string; searchText?: string};
type Guide = {source: string; page: string; title: string; section: string; searchText: string};

export default function SearchPage(): React.ReactNode {
  const solutionsUrl = useBaseUrl('/data/solutions.json');
  const readmesUrl = useBaseUrl('/data/readmes.json');
  const [solutions, setSolutions] = useState<Solution[]>([]);
  const [guides, setGuides] = useState<Guide[]>([]);
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    Promise.all([
      fetch(solutionsUrl).then((response) => { if (!response.ok) throw new Error(); return response.json() as Promise<Solution[]>; }),
      fetch(readmesUrl).then((response) => { if (!response.ok) throw new Error(); return response.json() as Promise<Guide[]>; }),
    ]).then(([solutionItems, guideItems]) => {
      setSolutions(solutionItems);
      setGuides(guideItems);
      setStatus('ready');
    }).catch(() => setStatus('error'));
  }, [readmesUrl, solutionsUrl]);

  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return [];
    const terms = term.split(/\s+/);
    const guideResults = guides
      .filter((guide) => {
        const haystack = `${guide.title} ${guide.source} ${guide.searchText}`.toLowerCase();
        return terms.every((part) => haystack.includes(part));
      })
      .map((guide) => ({kind: 'guide' as const, title: guide.title, section: guide.section, path: guide.source, to: `/learn/${guide.page}`}));
    const solutionResults = solutions
      .filter((solution) => {
        const haystack = `${solution.title} ${solution.path} ${solution.searchText ?? ''}`.toLowerCase();
        return terms.every((part) => haystack.includes(part));
      })
      .map((solution) => ({kind: 'solution' as const, title: solution.title, section: solution.section, path: solution.path, to: `/explore?q=${encodeURIComponent(query.trim())}&file=${encodeURIComponent(solution.path)}`}));
    const combined = [...guideResults, ...solutionResults];
    const normalizedQuery = term.replace(/[^\p{L}\p{N}\s]/gu, ' ').replace(/\s+/g, ' ').trim();
    const rank = (result: (typeof combined)[number]) => {
      const title = result.title.toLowerCase();
      const path = result.path.toLowerCase();
      if (title === normalizedQuery) return 0;
      if (title.startsWith(normalizedQuery)) return 1;
      if (title.includes(normalizedQuery)) return 2;
      if (path.includes(normalizedQuery)) return 3;
      return 4;
    };
    return combined.sort((a, b) => rank(a) - rank(b) || a.title.localeCompare(b.title)).slice(0, 100);
  }, [guides, query, solutions]);

  return (
    <Layout title="Search the archive" description="Search topic explanations, README notes, and C++ solutions.">
      <main className={styles.page}>
        <header className={styles.header}>
          <h1>Search the archive</h1>
          <p>Search topic notes, problem explanations, and C++ files in one place.</p>
        </header>
        <div className={styles.searchBox}>
          <label htmlFor="archive-search">Search README notes and C++ solutions</label>
          <input id="archive-search" type="search" value={query} onChange={(event) => setQuery(event.currentTarget.value)} placeholder="Type at least two characters" />
          <p aria-live="polite">
            {status === 'loading'
              ? 'Loading the archive index…'
              : status === 'error'
                ? 'The search index could not be loaded. Refresh the page to try again.'
                : query.trim()
                  ? `${results.length}${results.length === 100 ? '+' : ''} matching results shown.`
                  : 'Search by problem name, topic, file, or a term from the code.'}
          </p>
        </div>
        <div className={styles.results}>
          {results.map((result) => (
            <Link key={`${result.kind}:${result.path}`} to={result.to} className={styles.result}>
              <span className={styles.resultType}>{result.kind === 'guide' ? 'README guide' : 'C++ source'} · {result.section}</span>
              <strong>{result.title}</strong>
              <small>{result.path}</small>
            </Link>
          ))}
          {status === 'ready' && query.trim() && results.length === 0 && <p className={styles.empty}>No matches. Try a different problem name, topic, file, or code term.</p>}
        </div>
      </main>
    </Layout>
  );
}
