import Head from "next/head";
import Link from "next/link";
import Card from "../../components/Card";
import styles from "../../styles/Users.module.css";

export default function UserDetailPage({ user }) {
  const address = [
    user.address.street,
    user.address.suite,
    user.address.city,
    user.address.zipcode,
  ].join(", ");

  return (
    <>
      <Head>
        <title>{`${user.name} | User Detail`}</title>
        <meta
          name="description"
          content={`Detail pengguna ${user.name} dari JSONPlaceholder.`}
        />
      </Head>

      <section className={styles.detailHeader}>
        <Link href="/" className={styles.backLink}>
          Kembali ke daftar pengguna
        </Link>
        <p className={styles.label}>Soal 2 - SSR Dynamic Route</p>
        <h1>{user.name}</h1>
        <p>
          Halaman ini memakai route <strong>/users/[id]</strong> dan mengambil
          data dengan <strong>getServerSideProps</strong>.
        </p>
      </section>

      <Card>
        <dl className={styles.detailList}>
          <div>
            <dt>Username</dt>
            <dd>@{user.username}</dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd>{user.email}</dd>
          </div>
          <div>
            <dt>Phone</dt>
            <dd>{user.phone}</dd>
          </div>
          <div>
            <dt>Website</dt>
            <dd>
              <a href={`https://${user.website}`} target="_blank" rel="noreferrer">
                {user.website}
              </a>
            </dd>
          </div>
          <div>
            <dt>Address</dt>
            <dd>{address}</dd>
          </div>
          <div>
            <dt>Company</dt>
            <dd>
              {user.company.name} - {user.company.catchPhrase}
            </dd>
          </div>
        </dl>
      </Card>
    </>
  );
}

export async function getServerSideProps(context) {
  const { id } = context.params;
  const response = await fetch(
    `https://jsonplaceholder.typicode.com/users/${id}`
  );

  if (!response.ok) {
    return {
      notFound: true,
    };
  }

  const user = await response.json();

  return {
    props: {
      user,
    },
  };
}
