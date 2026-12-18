import Head from "next/head";
import cv from "../data/cv.json";
import Header from "../components/Header";
import Section from "../components/Section";
import Entry from "../components/Entry";
import Publication from "../components/Publication";

const HOME_URL = "https://saskarkhadka.com.np/";
const has = (v) => (Array.isArray(v) ? v.length > 0 : !!v);
const entries = (items) => items.map((e, i) => <Entry key={i} {...e} />);

export default function Home() {
  const { general: g } = cv;
  const title = `${g.name} – ${g.title}`;
  const description = `Portfolio of ${g.name}, a data analyst in Nepal working on machine learning, Nepali language models, and text summarization.`;
  const profile = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: HOME_URL,
    name: title,
    description,
    mainEntity: {
      "@type": "Person",
      "@id": `${HOME_URL}#person`,
      name: g.name,
      jobTitle: g.title,
      url: HOME_URL,
      sameAs: g.links.map(({ url }) => url),
    },
    mentions: cv.publications.map(({ title, authors, year, url, publisher }) => ({
      "@type": "ScholarlyArticle",
      name: title,
      url,
      datePublished: String(year),
      author: authors.map((name) => ({
        "@type": "Person",
        name,
        ...(name === g.name && { "@id": `${HOME_URL}#person` }),
      })),
      ...(publisher && { publisher: { "@type": "Organization", name: publisher } }),
    })),
  };

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={HOME_URL} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={HOME_URL} />
        <meta property="og:site_name" content={g.name} />
        <meta name="twitter:card" content="summary" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(profile).replace(/</g, "\\u003c") }}
        />
      </Head>

      <Header
        name={g.name}
        title={g.title}
        contact={g.contact}
        links={g.links}
        details={g.details}
      />

      {has(g.profile) && (
        <Section id="about" title="Profile"><p>{g.profile}</p></Section>
      )}

      {has(cv.interests) && (
        <Section id="interests" title="Interests">
          <p>{cv.interests.join(" · ")}</p>
        </Section>
      )}

      {has(cv.experience) && (
        <Section id="experience" title="Work Experience">
          {entries(cv.experience)}
        </Section>
      )}

      {has(cv.education) && (
        <Section id="education" title="Education">{entries(cv.education)}</Section>
      )}

      {has(cv.publications) && (
        <Section id="publications" title="Publications">
          <ol className="pubs">
            {cv.publications.map((p, i) => (
              <Publication key={i} {...p} me={g.name} />
            ))}
          </ol>
        </Section>
      )}

      {has(cv.conferences) && (
        <Section id="conferences" title="Conferences">
          {entries(cv.conferences.map(({ name, role, ...rest }) => ({ role: name ?? role, ...rest })))}
        </Section>
      )}

      {has(cv.projects) && (
        <Section id="projects" title="Projects">{entries(cv.projects)}</Section>
      )}

      {has(cv.awards) && (
        <Section id="awards" title="Awards & Grants">{entries(cv.awards)}</Section>
      )}

      {has(cv.certifications) && (
        <Section id="certifications" title="Certifications">
          {entries(cv.certifications)}
        </Section>
      )}

      {Object.keys(cv.skills || {}).length > 0 && (
        <Section id="skills" title="Skills">
          <dl className="skills">
            {Object.entries(cv.skills).map(([group, items]) => (
              <div key={group}>
                <dt>{group}</dt>
                <dd>{items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </Section>
      )}

      {has(cv.languages) && (
        <Section id="languages" title="Languages">
          <p>{cv.languages.map((l) => `${l.name} (${l.level})`).join(" · ")}</p>
        </Section>
      )}

      {has(cv.references) && (
        <Section id="references" title="References"><p>{cv.references}</p></Section>
      )}
    </>
  );
}
