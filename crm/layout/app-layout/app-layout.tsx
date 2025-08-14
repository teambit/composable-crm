import React, { ReactNode } from 'react';
import { PageLayout, PageLayoutType } from '@my-crm/design.layouts.page-layout';
import { Link } from '@my-crm/design.navigation.link';
import classNames from 'classnames';
import styles from './app-layout.module.scss';

export type AppLayoutProps = {
  /**
   * The main content of the application layout
   */
  children: ReactNode;
  
  /**
   * Page metadata and configuration
   */
  page: PageLayoutType;
  
  /**
   * Custom class name for the app layout container
   */
  className?: string;
  
  /**
   * Custom class name for the content area
   */
  contentClassName?: string;
  
  /**
   * Custom style properties
   */
  style?: React.CSSProperties;
};

export function AppLayout({
  children,
  page,
  className,
  contentClassName,
  style,
}: AppLayoutProps) {
  return (
    <div className={classNames(styles.appLayout, className)} style={style}>
      <aside className={styles.sidebar}>
        <div className={styles.logo}>
          <h1 className={styles.logoText}>CRM Platform</h1>
        </div>
        
        <nav className={styles.navigation}>
          <ul className={styles.navList}>
            <li className={styles.navItem}>
              <Link href="/dashboard" className={styles.navLink}>
                <span className={styles.navIcon}>📊</span>
                <span className={styles.navText}>Dashboard</span>
              </Link>
            </li>
            <li className={styles.navItem}>
              <Link href="/customers" className={styles.navLink}>
                <span className={styles.navIcon}>👥</span>
                <span className={styles.navText}>Customers</span>
              </Link>
            </li>
            <li className={styles.navItem}>
              <Link href="/sales" className={styles.navLink}>
                <span className={styles.navIcon}>💰</span>
                <span className={styles.navText}>Sales</span>
              </Link>
            </li>
            <li className={styles.navItem}>
              <Link href="/marketing" className={styles.navLink}>
                <span className={styles.navIcon}>📣</span>
                <span className={styles.navText}>Marketing</span>
              </Link>
            </li>
            <li className={styles.navItem}>
              <Link href="/analytics" className={styles.navLink}>
                <span className={styles.navIcon}>📈</span>
                <span className={styles.navText}>Analytics</span>
              </Link>
            </li>
            <li className={styles.navItem}>
              <Link href="/settings" className={styles.navLink}>
                <span className={styles.navIcon}>⚙️</span>
                <span className={styles.navText}>Settings</span>
              </Link>
            </li>
          </ul>
        </nav>
        
        <div className={styles.userProfile}>
          <div className={styles.avatar}>
            <span>JD</span>
          </div>
          <div className={styles.userInfo}>
            <span className={styles.userName}>John Doe</span>
            <span className={styles.userRole}>Admin</span>
          </div>
        </div>
      </aside>
      
      <main className={styles.mainContent}>
        <PageLayout 
          page={page}
          className={styles.pageLayout}
          contentClassName={classNames(styles.pageContent, contentClassName)}
        >
          {children}
        </PageLayout>
      </main>
    </div>
  );
}