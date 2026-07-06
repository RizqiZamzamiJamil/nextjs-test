import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import Card from "../components/Card";
import products from "../data/products.json";
import styles from "../styles/Products.module.css";

function formatRupiah(value) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

export default function ProductsPage({ productList }) {
  return (
    <>
      <Head>
        <title>API Products | Frontend Test</title>
        <meta
          name="description"
          content="Products page showing local JSON data used by the API route."
        />
      </Head>

      <section className={styles.header}>
        <p className={styles.label}>Soal 3</p>
        <h1>Data Produk Lokal</h1>
        <p>
          Data di halaman ini berasal dari file <strong>data/products.json</strong>.
          Endpoint JSON tetap tersedia di <strong>/api/products</strong>.
        </p>
        <Link className={styles.apiButton} href="/api/products">
          Buka JSON API
        </Link>
      </section>

      <section className={styles.grid} aria-label="Daftar produk">
        {productList.map((product) => (
          <Card key={product.id} className={styles.productCard}>
            <Image
              src={product.imageUrl}
              alt={product.imageAlt}
              width={640}
              height={420}
              className={styles.productImage}
            />
            <div className={styles.cardTop}>
              <span>{product.category}</span>
              <strong>{product.status}</strong>
            </div>
            <h2>{product.name}</h2>
            <p>{product.description}</p>
            <dl className={styles.meta}>
              <div>
                <dt>Harga</dt>
                <dd>{formatRupiah(product.price)}</dd>
              </div>
              <div>
                <dt>Stok</dt>
                <dd>{product.stock} barang</dd>
              </div>
              <div>
                <dt>Brand</dt>
                <dd>{product.brand}</dd>
              </div>
            </dl>
          </Card>
        ))}
      </section>
    </>
  );
}

export async function getStaticProps() {
  return {
    props: {
      productList: products,
    },
  };
}
