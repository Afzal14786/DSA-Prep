import type {BrandName} from '@site/src/components/BrandIcon';

export type ProfileLink = {label: string; href: string; icon: BrandName; external: boolean};

// Public profile and contact destinations supplied by the site owner.
export const profiles: ProfileLink[] = [
  {label: 'GitHub', href: 'https://github.com/afzal14786', icon: 'github', external: true},
  {label: 'LeetCode', href: 'https://leetcode.com/u/0x4f5a4c/', icon: 'leetcode', external: true},
  {label: 'Codeforces', href: 'https://codeforces.com/profile/mdafzal14777', icon: 'codeforces', external: true},
  {label: 'CodeChef', href: 'https://www.codechef.com/users/iamafzal', icon: 'codechef', external: true},
  {label: 'AtCoder', href: 'https://atcoder.jp/users/iamafzal', icon: 'atcoder', external: true},
  {label: 'Portfolio', href: 'https://iamafzal.netlify.app', icon: 'portfolio', external: true},
  {label: 'Email', href: 'mailto:mdafzal14777@gmail.com', icon: 'email', external: false},
];
