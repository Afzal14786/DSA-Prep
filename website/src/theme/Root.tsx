import type {ReactNode} from 'react';
import '@fontsource-variable/inter';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';
import 'katex/dist/katex.min.css';

export default function Root({children}: {children: ReactNode}): ReactNode {
  return children;
}
