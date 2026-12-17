'use client';

import styles from '@/views/panel/Panel.module.css';

interface SidebarFooterProps {
  userName: string;
  onLogoutClick: () => void;
}

export function SidebarFooter({ userName, onLogoutClick }: SidebarFooterProps) {
  return (
    <div className={styles.sidebarFooter}>
      <div className={styles.sidebarUser} title={userName}>
        <span className={styles.sidebarUserIcon} aria-hidden="true">
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
        </span>
        <span className={styles.sidebarUserName}>{userName}</span>
      </div>

      <button type="button" className={styles.logoutBtn} onClick={onLogoutClick} suppressHydrationWarning>
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
          <polyline points="16 17 21 12 16 7" />
          <line x1="21" y1="12" x2="9" y2="12" />
        </svg>
        <span>Logout</span>
      </button>
    </div>
  );
}
