import React from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {BrandIcon, ExternalArrow} from '@site/src/components/BrandIcon';
import {profiles} from '@site/src/data/profileLinks';
import styles from './styles.module.css';

const profileIconStyles = {
  github: styles.icon_github,
  leetcode: styles.icon_leetcode,
  codeforces: styles.icon_codeforces,
  codechef: styles.icon_codechef,
  atcoder: styles.icon_atcoder,
  portfolio: styles.icon_portfolio,
  email: styles.icon_email,
};

export default function Footer(): React.ReactNode {
  const logo = useBaseUrl('/img/dsa-mark.svg');
  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <div className={styles.footerTop}>
          <div className={styles.brandBlock}>
            <Link className={styles.brand} to="/" aria-label="DSA Archive home">
              <img src={logo} alt="" aria-hidden="true" />
              <span>DSA Archive</span>
            </Link>
            <p>A personal C++ learning archive: concepts, problem solutions, and the reasoning behind different approaches.</p>
          </div>

          <nav className={styles.exploreBlock} aria-label="Footer navigation">
            <h2>Explore</h2>
            <Link to="/learn/archive-overview">Topic guides</Link>
            <Link to="/explore">Browse solutions</Link>
            <Link to="/search">Search the archive</Link>
          </nav>

          <div className={styles.profilesBlock}>
            <h2>Find me around the web</h2>
            <p>Profiles, contest platforms, and contact.</p>
            <ul className={styles.profileGrid}>
              {profiles.map((profile) => (
                <li key={profile.label}>
                  <a
                    className={styles.profileLink}
                    href={profile.href}
                    target={profile.external ? '_blank' : undefined}
                    rel={profile.external ? 'noreferrer' : undefined}
                    aria-label={profile.label === 'Email' ? 'Email Afzal' : `${profile.label} profile`}
                  >
                    <span className={`${styles.profileIcon} ${profileIconStyles[profile.icon]}`}>
                      <BrandIcon name={profile.icon} className={styles.iconSvg} />
                    </span>
                    <span>{profile.label}</span>
                    {profile.external && <ExternalArrow className={styles.externalArrow} />}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <span>© {new Date().getFullYear()} Afzal · C++ and DSA study archive</span>
          <a href="https://github.com/Afzal14786/DSA-Prep" target="_blank" rel="noreferrer">Repository source</a>
        </div>
      </div>
    </footer>
  );
}
