import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const siteDir = path.resolve(scriptDir, '..');
const repoDir = path.resolve(siteDir, '..');
const docsDir = path.join(siteDir, '.generated', 'docs');
const contentDir = path.join(siteDir, 'content');
const sourceDir = path.join(siteDir, 'static', 'source');
const manifestDir = path.join(siteDir, 'static', 'data');
const owner = 'Afzal14786';
const repo = 'DSA-Prep';
const branch = process.env.SOURCE_BRANCH || 'main';

for (const generatedPath of [docsDir, sourceDir, manifestDir]) {
  const resolved = path.resolve(generatedPath);
  if (!resolved.startsWith(`${siteDir}${path.sep}`)) throw new Error(`Refusing to clear a path outside the site: ${resolved}`);
  fs.rmSync(resolved, {recursive: true, force: true});
}

function walk(dir, accept) {
  const found = [];
  for (const entry of fs.readdirSync(dir, {withFileTypes: true})) {
    if (entry.name === '.git' || entry.name === 'node_modules' || entry.name === 'website') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) found.push(...walk(full, accept));
    else if (accept(full)) found.push(full);
  }
  return found;
}

function titleFrom(markdown, file) {
  const heading = markdown.match(/^#\s+(.+)$/m)?.[1];
  if (heading) return heading.replace(/[`*_~]/g, '').replace(/[\p{Extended_Pictographic}\uFE0F]/gu, '').trim();
  const folder = path.basename(path.dirname(file));
  return folder === '.' ? 'Repository overview' : folder.replaceAll('_', ' ').replaceAll('-', ' ');
}

function docsTarget(sourceReadme, generatedReadmes, target) {
  const [relativeTarget, fragment = ''] = target.split('#');
  const absoluteTarget = path.resolve(path.dirname(sourceReadme), decodeURIComponent(relativeTarget));
  const matched = generatedReadmes.find((candidate) => path.resolve(candidate.source) === absoluteTarget);
  if (!matched) return null;
  const current = generatedReadmes.find((candidate) => path.resolve(candidate.source) === path.resolve(sourceReadme));
  if (!current) return null;
  const from = path.posix.dirname(current.output);
  let relative = path.posix.relative(from, matched.outputTarget);
  if (!relative.startsWith('.')) relative = `./${relative}`;
  return `${relative}${fragment ? `#${fragment}` : ''}`;
}

function adaptMarkdown(markdown, sourceReadme, generatedReadmes) {
  const imagesHandled = markdown.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (whole, alt, target) => {
    if (/^(?:https?:|\/)/i.test(target)) return whole;
    const imagePath = path.resolve(path.dirname(sourceReadme), decodeURIComponent(target.split(/[ \t]/)[0]));
    return fs.existsSync(imagePath) ? whole : (alt ? `_${alt}_` : '');
  });
  return imagesHandled.replace(/(!?\[[^\]]*\]\()([^\s)]+)(\))/g, (whole, prefix, target, suffix) => {
    if (prefix.startsWith('!')) return whole;
    if (/^(?:https?:|mailto:|#|\/)/i.test(target)) return whole;
    const [filePart, fragment = ''] = target.split('#');
    const decoded = decodeURIComponent(filePart);
    const absolute = path.resolve(path.dirname(sourceReadme), decoded);
    const relativeToRepo = path.relative(repoDir, absolute).split(path.sep).join('/');
    if (relativeToRepo.startsWith('../')) return whole;

    if (relativeToRepo === 'website/README.md') {
      const sourceUrl = `https://github.com/${owner}/${repo}/blob/${branch}/website/README.md`;
      return `${prefix}${sourceUrl}${fragment ? `#${fragment}` : ''}${suffix}`;
    }

    if (/\.cpp$/i.test(decoded)) {
      const sourceUrl = `https://github.com/${owner}/${repo}/blob/${branch}/${relativeToRepo.split('/').map(encodeURIComponent).join('/')}`;
      return `${prefix}${sourceUrl}${fragment ? `#${fragment}` : ''}${suffix}`;
    }
    if (path.basename(decoded).toLowerCase() === 'readme.md') {
      const mapped = docsTarget(sourceReadme, generatedReadmes, `${decoded}${fragment ? `#${fragment}` : ''}`);
      return mapped ? `${prefix}${mapped}${suffix}` : whole;
    }
    if (fs.existsSync(absolute) && fs.statSync(absolute).isFile()) {
      const sourceUrl = `https://github.com/${owner}/${repo}/blob/${branch}/${relativeToRepo.split('/').map(encodeURIComponent).join('/')}`;
      return `${prefix}${sourceUrl}${fragment ? `#${fragment}` : ''}${suffix}`;
    }
    if (fs.existsSync(absolute) && fs.statSync(absolute).isDirectory()) {
      const treeUrl = `https://github.com/${owner}/${repo}/tree/${branch}/${relativeToRepo.split('/').map(encodeURIComponent).join('/')}`;
      return `${prefix}${treeUrl}${suffix}`;
    }
    return whole;
  });
}

function markdownForMdx(markdown) {
  const protectedSyntax = /(^```[^\n]*\r?\n[\s\S]*?^```[ \t]*$)|(^~~~[^\n]*\r?\n[\s\S]*?^~~~[ \t]*$)|(`[^`\n]*`)|(\$\$[\s\S]*?\$\$)|(\$(?:\\.|[^$\n])+\$)|<!--[\s\S]*?-->|(<\/?[A-Za-z][^>]*>)|([<>{}])/gm;
  return markdown.replace(protectedSyntax, (match, backtickFence, tildeFence, inlineCode, displayMath, inlineMath, htmlTag, literal) => {
    if (backtickFence || tildeFence || inlineCode || displayMath || inlineMath) return match;
    if (match.startsWith('<!--')) return '';
    if (htmlTag) return /^<br/i.test(match) ? '<br />' : match;
    if (htmlTag) return /^<br/i.test(match) ? '<br />' : match;
    if (literal === '<') return '&lt;';
    if (literal === '>') return '&gt;';
    return literal === '{' ? '&#123;' : '&#125;';
  });
}

function writeDoc(output, title, body) {
  fs.mkdirSync(path.dirname(output), {recursive: true});
  fs.writeFileSync(output, `---\ntitle: ${JSON.stringify(title)}\n---\n\n${body.trimStart()}`, 'utf8');
}

fs.mkdirSync(docsDir, {recursive: true});
fs.mkdirSync(sourceDir, {recursive: true});
fs.mkdirSync(manifestDir, {recursive: true});

const readmes = walk(repoDir, (file) => path.basename(file).toLowerCase() === 'readme.md')
  .sort((a, b) => a.localeCompare(b));
const mappedReadmes = readmes.map((source) => {
  const rel = path.relative(repoDir, source).split(path.sep).join('/');
  const folder = path.dirname(rel);
  const output = folder === '.' ? 'archive-overview.md' : `${folder}/index.md`;
  const outputTarget = output;
  return {source, rel, output, outputTarget};
});

for (const item of mappedReadmes) {
  const source = fs.readFileSync(item.source, 'utf8');
  const title = titleFrom(source, item.source);
  const transformed = adaptMarkdown(markdownForMdx(source), item.source, mappedReadmes)
    .replaceAll('#6-front-this-function-return-the-value-of-head-node', '#6-front--this-function-return-the-value-of-head-node');
  const output = path.join(docsDir, item.output);
  writeDoc(output, title, transformed);
  const githubPath = item.rel.split('/').map(encodeURIComponent).join('/');
  fs.appendFileSync(output, `\n\n---\n\n[Open the original README on GitHub](https://github.com/${owner}/${repo}/blob/${branch}/${githubPath}). This page is generated from that file; edit the repository README to update its content.\n`, 'utf8');
}

const extraGuides = walk(contentDir, (file) => /\.mdx?$/.test(file));
for (const source of extraGuides) {
  const rel = path.relative(contentDir, source);
  const output = path.join(docsDir, 'guides', rel);
  writeDoc(output, titleFrom(fs.readFileSync(source, 'utf8'), source), fs.readFileSync(source, 'utf8'));
}

const imageFiles = walk(repoDir, (file) => /\.(?:svg|png|jpe?g|gif|webp)$/i.test(file));
for (const image of imageFiles) {
  const destination = path.join(docsDir, path.relative(repoDir, image));
  fs.mkdirSync(path.dirname(destination), {recursive: true});
  fs.copyFileSync(image, destination);
}

const cppFiles = walk(repoDir, (file) => file.endsWith('.cpp')).sort((a, b) => a.localeCompare(b));
const specialWords = {
  bfs: 'Breadth First Search',
  bst: 'Binary Search Tree',
  dfs: 'Depth First Search',
  dp: 'Dynamic Programming',
  dsu: 'Disjoint Set Union',
  lcs: 'Longest Common Subsequence',
  mcm: 'Matrix Chain Multiplication',
  nqueen: 'N Queens',
  pq: 'Priority Queue',
  trie: 'Trie',
  tries: 'Trie',
  i: 'I',
  ii: 'II',
  iii: 'III',
  iv: 'IV',
};

function readableWords(value) {
  if (/knapsack\s*0?1/i.test(value.replace(/[_-]/g, ' '))) return '0/1 Knapsack';
  const words = value
    .replace(/([a-z\d])([A-Z])/g, '$1 $2')
    .replace(/([A-Z])([A-Z][a-z])/g, '$1 $2')
    .replace(/([a-zA-Z])(\d)/g, '$1 $2')
    .replace(/&/g, ' and ')
    .replace(/[._+/-]+/g, ' ')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  return words.map((word) => {
    const lower = word.toLowerCase();
    if (Object.hasOwn(specialWords, lower)) return specialWords[lower];
    if (/^\d+$/.test(word)) return word;
    return `${lower[0].toUpperCase()}${lower.slice(1)}`;
  }).join(' ');
}

function solutionTitle(rel, source, problemSlug) {
  if (problemSlug) return readableWords(problemSlug);

  const explicit = source.match(/^\s*(?:\/\/|\/\*|\*)\s*(?:problem|question|title)\s*:\s*(.+?)\s*$/im)?.[1];
  if (explicit && !/^https?:\/\//i.test(explicit)) return explicit.replace(/[\s*]+$/, '').trim();

  const baseName = path.basename(rel, '.cpp');
  const baseTitle = readableWords(baseName);
  if (!/^(?:main|day\s*\d+|solution|sol|temp|test|code)$/i.test(baseTitle)) return baseTitle;

  const brief = source.match(/@brief\s+([^\r\n*]+)/i)?.[1]?.trim();
  if (brief && brief.length <= 100) {
    const descriptiveBrief = brief.replace(/^impleme\w*\s*/i, '').replace(/^of\s+/i, '');
    return readableWords(descriptiveBrief);
  }

  const parts = path.dirname(rel).split('/').filter((part) =>
    part !== '.' && !/^(?:question|questions|leetcode|algo|algorithms)$/i.test(part),
  );
  if (rel.startsWith('leetcode/')) {
    return `LeetCode ${readableWords(parts.join(' '))} ${baseTitle}`.trim();
  }

  const finalPart = parts.at(-1) ?? path.basename(path.dirname(rel));
  const contextParts = /^(?:traversal|conversion|stl|implementation|implementations|practice)$/i.test(finalPart)
    ? parts.slice(-2)
    : [finalPart];
  return `${readableWords(contextParts.join(' '))} Example`;
}

const manifest = cppFiles.map((file) => {
  const rel = path.relative(repoDir, file).split(path.sep).join('/');
  const source = fs.readFileSync(file, 'utf8');
  const problemSlug = source.match(/leetcode\.com\/problems\/([^/?#]+)/i)?.[1];
  const questionUrl = source.match(/https?:\/\/(?:www\.)?leetcode\.com\/problems\/[^\s)<>"']+/i)?.[0]?.replace(/[?#].*$/, '').replace(/[.,]+$/, '');
  const name = readableWords(path.basename(file, '.cpp'));
  const section = rel.split('/')[0];
  const title = solutionTitle(rel, source, problemSlug);
  const searchText = source
    .replace(/https?:\/\/\S+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 6000);
  const destination = path.join(sourceDir, rel);
  fs.mkdirSync(path.dirname(destination), {recursive: true});
  fs.copyFileSync(file, destination);
  return {path: rel, name, title, section, bytes: Buffer.byteLength(source), problemSlug, questionUrl, searchText};
});

fs.writeFileSync(path.join(manifestDir, 'solutions.json'), JSON.stringify(manifest), 'utf8');
fs.writeFileSync(
  path.join(manifestDir, 'readmes.json'),
  JSON.stringify(mappedReadmes.map(({rel, output, source}) => {
    const content = fs.readFileSync(source, 'utf8');
    return {
      source: rel,
      page: output.replace(/\.md$/, ''),
      title: titleFrom(content, source),
      section: path.dirname(rel) === '.' ? 'Repository' : path.dirname(rel).split('/')[0],
      searchText: content
        .replace(/```[\s\S]*?```/g, ' ')
        .replace(/<[^>]+>/g, ' ')
        .replace(/!?(\[[^\]]*\])\([^)]*\)/g, '$1')
        .replace(/[`*_>#|~-]/g, ' ')
        .replace(/\s+/g, ' ')
        .toLowerCase(),
    };
  })),
  'utf8',
);
console.log(`Prepared ${mappedReadmes.length} README pages and ${manifest.length} C++ solutions.`);
