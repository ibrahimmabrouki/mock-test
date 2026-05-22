import styles from "./loading.module.css";

function Loading({ message }) {
  return (
    <div className={styles.loading_overlay}>
      <div className={styles.dots}>
        <span className={styles.dot}></span>
        <span className={styles.dot}></span>
        <span className={styles.dot}></span>
        <span className={styles.dot}></span>
        <span className={styles.dot}></span>
      </div>

      {message && <p className={styles.message}>{message}</p>}
    </div>
  );
}

export default Loading;