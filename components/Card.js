import styles from "../styles/Card.module.css";

export default function Card({ children, className = "" }) {
  const cardClassName = className
    ? `${styles.card} ${className}`
    : styles.card;

  return <div className={cardClassName}>{children}</div>;
}
