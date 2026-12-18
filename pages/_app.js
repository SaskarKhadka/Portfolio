import Head from "next/head";
import "../styles/globals.css";
import Nav from "../components/Nav";
import cv from "../data/cv.json";

export default function App({ Component, pageProps }) {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <Nav />
      <main className="container">
        <Component {...pageProps} />
      </main>
      <footer className="footer">
        <span>© {new Date().getFullYear()} {cv.general.name}</span>
        <button onClick={() => window.print()}>Download PDF</button>
      </footer>
    </>
  );
}