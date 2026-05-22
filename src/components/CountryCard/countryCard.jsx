import styles from "./countryCard.module.css";

function CountryCard({ c }) {
  return (
    <div className={styles.card}>
      <img className={styles.flag} src={c.flag} alt={c.name} />

      <div className={styles.info}>
        <h3 className={styles.name}>{c.name}</h3>
        <p className={styles.region}>{c.region}</p>
      </div>
    </div>
  );
}

export default CountryCard;