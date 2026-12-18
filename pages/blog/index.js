import Head from "next/head";

export default function Blog() {
  return (
    <>
      <Head>
        <title>Blog – Saskar Khadka</title>
        <meta name="description" content="Articles and study notes." />
        <link rel="canonical" href="https://saskarkhadka.com.np/blog/" />
        <meta name="robots" content="noindex" />
      </Head>
      <section className="section blog">
        <h2>Blog</h2>
        <div className="section-body">
          <p>Articles and study notes are coming soon.</p>
        </div>
      </section>
    </>
  );
}
