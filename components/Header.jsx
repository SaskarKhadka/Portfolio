export default function Header({ name, title, contact = [], links = [], details = {} }) {
  const row = (items) => (
    <p className="contact">
      {items.map((c, i) => (
        <span key={i}>{c.url ? <a href={c.url}>{c.label}</a> : c.label}</span>
      ))}
    </p>
  );

  return (
    <header className="header">
      <h1>{name}</h1>
      <p className="title">{title}</p>
      {row(contact)}
      {links.length > 0 && row(links)}
      {Object.keys(details).length > 0 && (
        <p className="contact muted">
          {Object.entries(details).map(([k, v]) => (
            <span key={k}>{k}: {v}</span>
          ))}
        </p>
      )}
    </header>
  );
}