import { FcGoogle } from "react-icons/fc";
import { FaFacebookF, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import styles from "./icons.module.css";

function Icons() {
  return (
    <div className={styles.icons_wrapper}>
      {/* Google Icon */}
      <button
        className={`${styles.icon_button} ${styles.google}`}
        type="button"
      >
        <FcGoogle className={styles.icon} />
      </button>

      {/* Facebook Icon */}
      <button
        className={`${styles.icon_button} ${styles.facebook}`}
        type="button"
      >
        <FaFacebookF className={styles.icon} />
      </button>

      {/* LinkedIn Icon */}
      <button
        className={`${styles.icon_button} ${styles.linkedin}`}
        type="button"
      >
        <FaLinkedinIn className={styles.icon} />
      </button>

      {/* Twitter Icon */}
      <button
        className={`${styles.icon_button} ${styles.twitter}`}
        type="button"
      >
        <FaXTwitter className={styles.icon} />
      </button>
    </div>
  );
}

export default Icons;
