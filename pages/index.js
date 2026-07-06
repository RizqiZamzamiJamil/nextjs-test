import Head from "next/head";
import Link from "next/link";
import Card from "../components/Card";
import styles from "../styles/Users.module.css";

export default function HomePage({ users }) {
  return (
    <>
      <Head>
        <title>Users | Frontend Test</title>
        <meta
          name="description"
          content="A simple users list page for the Next.js frontend test."
        />
      </Head>

      <section className={styles.hero}>
        <p className={styles.label}>Soal 2</p>
        <h1>Daftar Pengguna</h1>
        <p>
          Data pengguna diambil dari JSONPlaceholder dan setiap kartu memiliki
          link ke halaman detail dengan dynamic route.
        </p>
      </section>

      <section className={styles.grid} aria-label="Daftar pengguna">
        {users.map((user) => (
          <Card key={user.id}>
            <div className={styles.userInfo}>
              <p className={styles.username}>@{user.username}</p>
              <h2>{user.name}</h2>
              <p>{user.email}</p>
            </div>
            <Link className={styles.detailLink} href={`/users/${user.id}`}>
              Lihat Detail
            </Link>
          </Card>
        ))}
      </section>
    </>
  );
}

export async function getStaticProps() {
  const response = await fetch("https://jsonplaceholder.typicode.com/users");
  const users = await response.json();

  return {
    props: {
      users,
    },
  };
}
