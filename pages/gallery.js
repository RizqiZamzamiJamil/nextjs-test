import Head from "next/head";
import Image from "next/image";
import products from "../data/products.json";
import styles from "../styles/Gallery.module.css";

export default function GalleryPage() {
  return (
    <>
      <Head>
        <title>Gallery | Frontend Test</title>
        <meta
          name="description"
          content="Responsive image gallery using next/image."
        />
      </Head>

      <section className={styles.header}>
        <p className={styles.label}>Soal 5</p>
        <h1>Galeri Hardware Gaming</h1>
        <p>
          Galeri ini memakai gambar dari data produk lokal dan dirender dengan
          <strong> next/image</strong>.
        </p>
      </section>

      <section className={styles.grid} aria-label="Galeri gambar">
        {products.map((product, index) => (
          <figure className={styles.figure} key={product.id}>
            <Image
              src={product.imageUrl}
              alt={product.imageAlt}
              width={640}
              height={420}
              className={styles.image}
              priority={index === 0}
            />
            <figcaption>
              <strong>{product.name}</strong>
              <span>{product.category}</span>
            </figcaption>
          </figure>
        ))}
      </section>
    </>
  );
}
