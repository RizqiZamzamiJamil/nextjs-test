import Head from "next/head";
import Card from "../components/Card";
import styles from "../styles/Articles.module.css";

export default function ArticlesPage({ articles }) {
  return (
    <>
      <Head>
        <title>Articles | Frontend Test</title>
        <meta
          name="description"
          content="Static generated articles page using getStaticProps."
        />
      </Head>

      <section className={styles.header}>
        <p className={styles.label}>Soal 1</p>
        <h1>Artikel Statis</h1>
        <p>
          Halaman ini mengambil data artikel saat build menggunakan
          <strong> getStaticProps</strong>.
        </p>
      </section>

      <section className={styles.articleGrid} aria-label="Daftar artikel">
        {articles.map((article) => (
          <Card key={article.id}>
            <article className={styles.article}>
              <h2>{article.title}</h2>
              <p>{article.body}</p>
            </article>
          </Card>
        ))}
      </section>
    </>
  );
}

export async function getStaticProps() {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts");
  const articles = await response.json();

  return {
    props: {
      articles,
    },
  };
}
