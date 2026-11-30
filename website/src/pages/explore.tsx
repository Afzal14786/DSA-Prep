import React, {useEffect, useMemo, useRef, useState} from 'react';
import Layout from '@theme/Layout';
import CodeBlock from '@theme/CodeBlock';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {useLocation} from '@docusaurus/router';
import {BrandIcon} from '@site/src/components/BrandIcon';
import styles from './explore.module.css';

type Solution = {
  path: string;
  name: string;
  title: string;
  section: string;
  bytes: number;
  problemSlug?: string;
  questionUrl?: string;
  searchText?: string;
};
type IndexStatus = 'loading' | 'ready' | 'error';
type SourceStatus = 'idle' | 'loading' | 'ready' | 'error';
type ApproachMarker = {title: string; line: number; complexity?: string};

function fileName(path: string): string {
  return path.split('/').at(-1) ?? path;
}

function findApproaches(source: string): ApproachMarker[] {
  const lines = source.split('\n');
  const markers: ApproachMarker[] = [];
  const markerPattern = /^\s*(?:\/\/|\/\*|\*)\s*(?:(?:approach|method)\s*(?:#|no\.?\s*)?(\d+|one|two|three|four|five)?\s*[:.)\-–—]?\s*(.{0,90})|((?:brute force|better|optimized|optimal|recursive|memoization|tabulation)(?:\s+approach)?))\s*$/i;

  lines.forEach((line, index) => {
    const match = line.match(markerPattern);
    if (!match) return;
    const label = match[2]?.replace(/[;:.\s]+$/, '').trim() || match[3]?.trim();
    const number = match[1];
    const heading = label
      ? label[0].toUpperCase() + label.slice(1)
      : number
        ? `Approach ${number}`
        : 'Approach';
    const complexity = lines.slice(index, index + 8).join(' ').match(/(?:time\s+|space\s+)?complexity\s*[:=\- ]*\s*(O\s*\([^)]{1,30}\))/i)?.[1]
      ?? lines.slice(index, index + 5).join(' ').match(/\bO\s*\([^)]{1,30}\)/)?.[0];
    markers.push({title: heading, line: index + 1, complexity});
  });

  return markers.filter((marker, index) => markers.findIndex((item) => item.line === marker.line) === index);
}

export default function ExplorePage(): React.ReactNode {
  const location = useLocation();
  const manifestUrl = useBaseUrl('/data/solutions.json');
  const sourceBase = useBaseUrl('/source/');
  const [solutions, setSolutions] = useState<Solution[]>([]);
  const [query, setQuery] = useState('');
  const [section, setSection] = useState('All topics');
  const [selected, setSelected] = useState<Solution | null>(null);
  const [selectionInitialized, setSelectionInitialized] = useState(false);
  const [comparePath, setComparePath] = useState('');
  const [compareMode, setCompareMode] = useState(false);
  const [code, setCode] = useState('');
  const [compareCode, setCompareCode] = useState('');
  const [status, setStatus] = useState<IndexStatus>('loading');
  const [sourceStatus, setSourceStatus] = useState<SourceStatus>('idle');
  const [compareStatus, setCompareStatus] = useState<SourceStatus>('idle');
  const [copyStatus, setCopyStatus] = useState('');
  const sourceRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    fetch(manifestUrl)
      .then((response) => {
        if (!response.ok) throw new Error('The solution index could not be loaded.');
        return response.json() as Promise<Solution[]>;
      })
      .then((items) => {
        if (cancelled) return;
        setSolutions(items);
        setStatus('ready');
      })
      .catch(() => { if (!cancelled) setStatus('error'); });
    return () => { cancelled = true; };
  }, [manifestUrl]);

  useEffect(() => {
    if (!solutions.length) return;
    const params = new URLSearchParams(location.search);
    const incomingQuery = params.get('q') ?? '';
    const incomingFile = params.get('file');
    setQuery(incomingQuery);
    const selectedFile = incomingFile ? solutions.find((item) => item.path === incomingFile) : undefined;
    const matchingFile = incomingQuery
      ? solutions.find((item) => `${item.title} ${item.name} ${item.path} ${item.searchText ?? ''}`.toLowerCase().includes(incomingQuery.toLowerCase()))
      : undefined;
    setSelected(selectedFile ?? matchingFile ?? solutions[0] ?? null);
    setSelectionInitialized(true);
    setComparePath('');
    setCompareMode(false);
  }, [location.search, solutions]);

  useEffect(() => {
    if (!selected) {
      setCode('');
      setSourceStatus('idle');
      return;
    }
    let cancelled = false;
    setCode('');
    setSourceStatus('loading');
    fetch(`${sourceBase}${selected.path.split('/').map(encodeURIComponent).join('/')}`)
      .then((response) => {
        if (!response.ok) throw new Error('The C++ source could not be loaded.');
        return response.text();
      })
      .then((source) => {
        if (!cancelled) { setCode(source); setSourceStatus('ready'); }
      })
      .catch(() => { if (!cancelled) setSourceStatus('error'); });
    return () => { cancelled = true; };
  }, [selected, sourceBase]);

  useEffect(() => {
    if (!comparePath) {
      setCompareCode('');
      setCompareStatus('idle');
      return;
    }
    let cancelled = false;
    const encodedPath = comparePath.split('/').map(encodeURIComponent).join('/');
    setCompareCode('');
    setCompareStatus('loading');
    fetch(`${sourceBase}${encodedPath}`)
      .then((response) => {
        if (!response.ok) throw new Error('The second source file could not be loaded.');
        return response.text();
      })
      .then((source) => {
        if (!cancelled) { setCompareCode(source); setCompareStatus('ready'); }
      })
      .catch(() => { if (!cancelled) setCompareStatus('error'); });
    return () => { cancelled = true; };
  }, [comparePath, sourceBase]);

  const sections = useMemo(
    () => ['All topics', ...Array.from(new Set(solutions.map((item) => item.section))).sort()],
    [solutions],
  );
  const visible = useMemo(() => {
    const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return solutions
      .filter((item) => {
        const haystack = `${item.title} ${item.name} ${item.path} ${item.section} ${item.searchText ?? ''}`.toLowerCase();
        return (section === 'All topics' || item.section === section) && terms.every((term) => haystack.includes(term));
      })
      .sort((a, b) => a.title.localeCompare(b.title) || a.path.localeCompare(b.path));
  }, [query, section, solutions]);

  useEffect(() => {
    if (!selectionInitialized) return;
    if (selected && visible.some((item) => item.path === selected.path)) return;
    setSelected(visible[0] ?? null);
    setComparePath('');
    setCompareMode(false);
  }, [selected, selectionInitialized, visible]);

  const related = selected?.problemSlug
    ? solutions.filter((item) => item.problemSlug === selected.problemSlug && item.path !== selected.path)
    : [];
  const compared = solutions.find((item) => item.path === comparePath) ?? null;
  const approaches = useMemo(() => findApproaches(code), [code]);

  async function copySource(source: string) {
    if (!source) return;
    try {
      await navigator.clipboard.writeText(source);
      setCopyStatus('Copied');
    } catch {
      setCopyStatus('Copy is unavailable in this browser');
    }
    window.setTimeout(() => setCopyStatus(''), 2000);
  }

  function jumpToApproach(lineNumber: number) {
    const codeLines = sourceRef.current?.querySelector('pre code')?.children;
    const targetLine = codeLines?.item(lineNumber - 1);
    targetLine?.scrollIntoView({behavior: 'smooth', block: 'center'});
  }

  const githubUrl = selected
    ? `https://github.com/Afzal14786/DSA-Prep/blob/main/${selected.path.split('/').map(encodeURIComponent).join('/')}`
    : '';

  return (
    <Layout title="Browse C++ solutions" description="Search, explore, and compare the C++ solutions in the DSA archive.">
      <main className={styles.page}>
        <header className={styles.heading}>
          <div>
            <h1>Explore solutions</h1>
            <p>Find a problem by name, topic, filename, or a term from its code. Select an entry to inspect the C++ source and any other archived implementations of the same question.</p>
          </div>
          <div className={styles.archiveCount}>
            <strong>{status === 'ready' ? solutions.length : '—'}</strong>
            <span>source files</span>
          </div>
        </header>

        <section className={styles.workspace} aria-label="C++ solution browser">
          <aside className={styles.listPane} aria-label="Solution results">
            <div className={styles.filters}>
              <label className={styles.searchField} htmlFor="solution-search">
                <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="8.7" cy="8.7" r="5.8" /><path d="m13 13 4 4" /></svg>
                <span className={styles.visuallyHidden}>Search solutions by problem, topic, filename, or code</span>
                <input
                  id="solution-search"
                  type="search"
                  placeholder="Problem, topic, filename, or code"
                  value={query}
                  onChange={(event) => setQuery(event.currentTarget.value)}
                />
                {query && <button className={styles.clearSearch} type="button" onClick={() => setQuery('')} aria-label="Clear search">×</button>}
              </label>
              <label className={styles.filterField} htmlFor="topic-filter">
                <span>Filter by topic</span>
                <select id="topic-filter" value={section} onChange={(event) => setSection(event.currentTarget.value)}>
                  {sections.map((name) => <option key={name}>{name}</option>)}
                </select>
              </label>
            </div>
            <div className={styles.resultsHeading}>
              <div><h2>Problem index</h2><p>Choose a problem to open its solution.</p></div>
              <span aria-live="polite">{status === 'ready' ? `${visible.length} ${visible.length === 1 ? 'result' : 'results'}` : status === 'error' ? 'Error' : 'Loading'}</span>
            </div>
            <ul className={styles.results}>
              {visible.map((item) => (
                <li key={item.path}>
                  <button
                    type="button"
                    className={`${styles.result} ${selected?.path === item.path ? styles.selected : ''}`}
                    aria-pressed={selected?.path === item.path}
                    onClick={() => { setSelected(item); setComparePath(''); setCompareMode(false); }}
                  >
                    <span className={styles.resultTitle}>{item.title}</span>
                    <span className={styles.resultMeta}><span>{item.section.replaceAll('_', ' ')}</span><span className={styles.resultPath}>{item.path}</span></span>
                  </button>
                </li>
              ))}
              {status === 'loading' && <li className={styles.empty} role="status">Loading problem names and source files…</li>}
              {status === 'error' && <li className={styles.empty} role="alert">The solution index could not be loaded. Refresh the page to try again.</li>}
              {status === 'ready' && visible.length === 0 && <li className={styles.empty}>No matching solution. Try fewer words or clear the topic filter.</li>}
            </ul>
          </aside>

          <section className={styles.detailPane} aria-label="Selected problem and C++ source">
            {selected ? (
              <>
                <header className={styles.problemHeader}>
                  <div className={styles.problemHeading}>
                    <div className={styles.problemMeta}><span>{selected.section.replaceAll('_', ' ')}</span><span>·</span><span>{fileName(selected.path)}</span></div>
                    <h2>{selected.title}</h2>
                    <p className={styles.problemPath}>{selected.path}</p>
                  </div>
                  <div className={styles.problemActions}>
                    {selected.questionUrl && <a className={styles.questionLink} href={selected.questionUrl} target="_blank" rel="noreferrer">Problem statement <span aria-hidden="true">↗</span></a>}
                    <a className={styles.sourceLink} href={githubUrl} target="_blank" rel="noreferrer"><BrandIcon name="github" className={styles.githubIcon} />Original file <span aria-hidden="true">↗</span></a>
                  </div>
                </header>

                {related.length > 0 && (
                  <section className={styles.compareTools} aria-label="Compare archived implementations">
                    <div className={styles.compareIntro}>
                      <h3>{related.length + 1} implementations of this problem</h3>
                      <p>Choose another archived file to compare both implementations side by side.</p>
                    </div>
                    <div className={styles.compareControls}>
                      <label htmlFor="compare-source">Compare with</label>
                      <select id="compare-source" value={comparePath} onChange={(event) => { setComparePath(event.currentTarget.value); setCompareMode(false); }}>
                        <option value="">Choose an implementation</option>
                        {related.map((item) => <option key={item.path} value={item.path}>{item.section.replaceAll('_', ' ')} · {fileName(item.path)}</option>)}
                      </select>
                      <button className={styles.compareButton} type="button" disabled={!comparePath || compareStatus === 'loading'} onClick={() => setCompareMode((value) => !value)}>
                        {compareMode ? 'Close comparison' : 'Compare side by side'}
                      </button>
                    </div>
                  </section>
                )}

                {related.length === 0 && approaches.length > 0 && (
                  <section className={styles.approachTools} aria-label="Approaches marked in this source file">
                    <div className={styles.compareIntro}>
                      <h3>Approach headings in this file</h3>
                      <p>Use these markers to move between the approaches documented in the original C++ source.</p>
                    </div>
                    <div className={styles.approachList}>
                      {approaches.map((approach, index) => (
                        <button key={`${approach.line}-${index}`} type="button" onClick={() => jumpToApproach(approach.line)}>
                          <span>{approach.title}</span>
                          {approach.complexity && <code>{approach.complexity}</code>}
                          <small>Line {approach.line}</small>
                        </button>
                      ))}
                    </div>
                  </section>
                )}

                {compareMode && compared ? (
                  <div className={styles.comparison} aria-label="Side-by-side C++ implementation comparison">
                    {[
                      {item: selected, source: code, state: sourceStatus},
                      {item: compared, source: compareCode, state: compareStatus},
                    ].map(({item, source, state}) => (
                      <section className={styles.editorPanel} key={item.path}>
                        <div className={styles.editorToolbar}>
                          <span className={styles.editorFile}><span className={styles.fileDot} />{fileName(item.path)}</span>
                          <span className={styles.languageTag}>C++</span>
                          <button className={styles.copyButton} type="button" disabled={!source} onClick={() => copySource(source)}>Copy</button>
                        </div>
                        <p className={styles.editorPath}>{item.path}</p>
                        <div className={styles.editorCode}>
                          {source ? <CodeBlock language="cpp" showLineNumbers>{source}</CodeBlock> : <p className={styles.loadingCode} role={state === 'error' ? 'alert' : 'status'}>{state === 'error' ? 'Could not load this source. Open the original file above.' : 'Loading source…'}</p>}
                        </div>
                      </section>
                    ))}
                  </div>
                ) : (
                  <section className={styles.editorPanel} aria-label="C++ implementation">
                    <div className={styles.editorToolbar}>
                      <span className={styles.editorFile}><span className={styles.fileDot} />{fileName(selected.path)}</span>
                      <span className={styles.languageTag}>C++</span>
                      <span className={styles.lineCount}>{code ? `${code.split('\n').length} lines` : ''}</span>
                      <button className={styles.copyButton} type="button" disabled={!code} onClick={() => copySource(code)}>{copyStatus || 'Copy code'}</button>
                    </div>
                    <div className={styles.editorCode} ref={sourceRef}>
                      {sourceStatus === 'ready'
                        ? <CodeBlock language="cpp" showLineNumbers>{code}</CodeBlock>
                        : <p className={styles.loadingCode} role={sourceStatus === 'error' ? 'alert' : 'status'}>{sourceStatus === 'error' ? 'Could not load this source file. Open the original file above.' : 'Loading the C++ source…'}</p>}
                    </div>
                    {copyStatus && <span className={styles.visuallyHidden} role="status">{copyStatus}</span>}
                  </section>
                )}
              </>
            ) : (
              <div className={styles.emptyState}>
                <h2>{status === 'error' ? 'Problem index unavailable' : 'Select a problem'}</h2>
                <p>{status === 'error' ? 'Refresh this page to load the solution index.' : 'Search or filter the problem index. The selected problem name, source location, comparison options, and C++ editor will appear here.'}</p>
              </div>
            )}
          </section>
        </section>
      </main>
    </Layout>
  );
}
