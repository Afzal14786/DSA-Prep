import React from 'react';
import {siGithub, siLeetcode, siCodeforces, siCodechef} from 'simple-icons';
import useBaseUrl from '@docusaurus/useBaseUrl';

export type BrandName = 'github' | 'leetcode' | 'codeforces' | 'codechef' | 'atcoder' | 'portfolio' | 'email';

const icons = {
  github: siGithub,
  leetcode: siLeetcode,
  codeforces: siCodeforces,
  codechef: siCodechef,
};

export function BrandIcon({name, className}: {name: BrandName; className?: string}): React.ReactNode {
  const atcoderLogo = useBaseUrl('/img/brands/atcoder-logo.svg');
  if (name === 'atcoder') {
    return <img className={className} src={atcoderLogo} alt="" aria-hidden="true" />;
  }
  if (name === 'portfolio') {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" />
        <path d="M3.8 12h16.4M12 3.5c2.2 2.4 3.3 5.2 3.3 8.5s-1.1 6.1-3.3 8.5c-2.2-2.4-3.3-5.2-3.3-8.5s1.1-6.1 3.3-8.5Z" />
      </svg>
    );
  }
  if (name === 'email') {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
        <path d="m4.5 7 7.5 6 7.5-6" />
      </svg>
    );
  }
  const icon = icons[name];
  return <svg className={className} viewBox="0 0 24 24" role="img" aria-hidden="true"><path d={icon.path} /></svg>;
}

export function ExternalArrow({className}: {className?: string}): React.ReactNode {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4.5 11.5 11 5m-5.8 0H11v5.8" />
    </svg>
  );
}
