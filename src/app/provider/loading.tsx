import styles from '@/views/panel/Panel.module.css';

export default function ProviderLoading() {
  return (
    <div className={styles.card} role="status" style={{ color: 'var(--text-muted)', fontWeight: 600 }}>
      Loading page...
    </div>
  );
}

