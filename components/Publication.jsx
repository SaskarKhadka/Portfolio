export default function Publication({ authors, year, title, venue, publisher, url, me }) {
  return (
    <li className="pub">
      {authors.map((a, i) => (
        <span key={i}>
          {a === me ? <strong>{a}</strong> : a}
          {i < authors.length - 1 ? ", " : ""}
        </span>
      ))}{" "}
      ({year}). {url ? <a href={url}>{title}</a> : title}.{" "}
      <em>{venue}</em>.{publisher && ` ${publisher}.`}
    </li>
  );
}