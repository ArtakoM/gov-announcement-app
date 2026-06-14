import type { ReactNode } from 'react';
import { NavBar } from '@/components/layout/nav-bar';
import styles from './page-layout.module.css';

export function PageLayout({ children }: { children: ReactNode }) {
  return (
    <div className={styles.app}>
      <NavBar />
      <main className={styles.container}>{children}</main>
    </div>
  );
}
