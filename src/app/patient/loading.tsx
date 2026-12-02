import styles from '@/views/panel/Panel.module.css';

export default function PatientLoading() {
  return (
    <div className={styles.card} style={{ color: 'var(--text-muted)', fontWeight: 600 }}>
      Loading page...
    </div>
  );
}

