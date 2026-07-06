import Link from "next/link";
import { useRouter } from "next/router";
import styles from "../styles/Layout.module.css";

const links = [
  { href: "/articles", label: "Static", note: "Soal 1" },
  { href: "/", label: "Dynamic", note: "Soal 2" },
  { href: "/products", label: "API", note: "Soal 3" },
  { href: "/register", label: "Form", note: "Soal 4" },
  { href: "/gallery", label: "Image", note: "Soal 5" },
];

export default function Navbar() {
  const router = useRouter();

  function isActive(href) {
    if (href === "/") {
      return router.pathname === "/" || router.pathname.startsWith("/users");
    }

    return router.pathname === href;
  }

  return (
    <header className={styles.navbar}>
      <div className={styles.navInner}>
        <Link href="/" className={styles.brand}>
          <span>Frontend Test</span>
          <small>Next.js Pages Router</small>
        </Link>
        <nav className={styles.navLinks} aria-label="Navigasi utama">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={isActive(link.href) ? styles.activeLink : undefined}
            >
              <span>{link.label}</span>
              <small>{link.note}</small>
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
