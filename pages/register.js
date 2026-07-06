import Head from "next/head";
import { useRef, useState } from "react";
import Card from "../components/Card";
import styles from "../styles/Register.module.css";

const initialForm = {
  name: "",
  email: "",
  password: "",
};

export default function RegisterPage() {
  const [formData, setFormData] = useState(initialForm);
  const [submittedData, setSubmittedData] = useState(null);
  const resultRef = useRef(null);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmittedData(formData);

    setTimeout(() => {
      resultRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  }

  return (
    <>
      <Head>
        <title>Register | Frontend Test</title>
        <meta
          name="description"
          content="Registration form using React useState."
        />
      </Head>

      <section className={styles.header}>
        <p className={styles.label}>Soal 4</p>
        <h1>Formulir Pendaftaran</h1>
        <p>
          Form ini memakai <strong>useState</strong> untuk mengelola input nama,
          email, dan password.
        </p>
      </section>

      <div className={styles.content}>
        <Card>
          <form className={styles.form} onSubmit={handleSubmit}>
            <label>
              Nama
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Masukkan nama"
                required
              />
            </label>

            <label>
              Email
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="nama@email.com"
                required
              />
            </label>

            <label>
              Password
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Masukkan password"
                required
              />
            </label>

            <button type="submit">Kirim Data</button>
          </form>
        </Card>

        {submittedData && (
          <Card className={styles.resultCard}>
            <section className={styles.result} aria-label="Data yang dikirim">
              <div ref={resultRef} className={styles.scrollTarget} />
              <h2>Data yang dikirim</h2>
              <p>
                <strong>Nama:</strong> {submittedData.name}
              </p>
              <p>
                <strong>Email:</strong> {submittedData.email}
              </p>
              <p>
                <strong>Password:</strong>{" "}
                {"*".repeat(submittedData.password.length)}
              </p>
            </section>
          </Card>
        )}
      </div>
    </>
  );
}
