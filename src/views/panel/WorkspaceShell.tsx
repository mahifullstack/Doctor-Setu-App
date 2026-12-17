'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRef, useState, type ReactNode } from 'react';
import { SidebarFooter } from './SidebarFooter';
import styles from './Panel.module.css';

interface WorkspaceShellProps {
  name: string;
  items: ReadonlyArray<{ href: string; label: string }>;
  renderIcon: (href: string) => ReactNode;
  userName: string;
  onLogoutClick: () => void;
  children: ReactNode;
}

export function WorkspaceShell({
  name, items, renderIcon, userName, onLogoutClick, children,
}: WorkspaceShellProps) {
  const pathname = usePathname();
  const [expandedPath, setExpandedPath] = useState<string | null>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const expanded = expandedPath === pathname;
  const current = items.find((item) => item.href === pathname)?.label;

  return (
    <>
      <aside
        className={styles.sidebar}
        onKeyDown={(event) => {
          if (event.key === 'Escape' && expanded) {
            setExpandedPath(null);
            toggle.current?.focus();
          }
        }}
      >
        <div className={styles.sidebarHeader}>
          <Link href="/" className={styles.workspaceLogo} aria-label="Doctor Setu home">
            <Image src="/logo.png" alt="" width={144} height={38} />
          </Link>
          <span className={styles.workspaceName}>{name}</span>
        </div>
        <button
          ref={toggle}
          type="button"
          className={styles.workspaceToggle}
          aria-expanded={expanded}
          aria-controls="workspace-navigation"
          onClick={() => setExpandedPath(expanded ? null : pathname)}
        >
          <span>Menu{current ? <span className={styles.currentSection}> / {current}</span> : null}</span>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d={expanded ? 'm6 15 6-6 6 6' : 'm6 9 6 6 6-6'} />
          </svg>
        </button>
        <div id="workspace-navigation" className={`${styles.workspaceNavigation} ${expanded ? styles.workspaceExpanded : ''}`}>
          <nav className={styles.navList} aria-label={name}>
            {items.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                aria-current={href === pathname ? 'page' : undefined}
                className={`${styles.navLink} ${href === pathname ? styles.navLinkActive : ''}`}
                onNavigate={() => setExpandedPath(null)}
              >
                <span aria-hidden="true">{renderIcon(href)}</span>
                <span>{label}</span>
              </Link>
            ))}
          </nav>
          <SidebarFooter userName={userName} onLogoutClick={onLogoutClick} />
        </div>
      </aside>
      <main id="main-content" tabIndex={-1} className={styles.main}>{children}</main>
    </>
  );
}
