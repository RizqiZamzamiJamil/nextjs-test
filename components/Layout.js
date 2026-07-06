import styles from "../styles/Layout.module.css";
import Navbar from "./Navbar";

export default function Layout({ children }) {
  return (
    <div className={styles.page}>
      <Navbar />
      <main className={styles.main}>{children}</main>
      <footer className={styles.footer}>
        Frontend Test - Next.js Pages Router
      </footer>
    </div>
  );
}
