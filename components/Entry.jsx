import RichText from "./RichText";


export default function Entry({ role, org, location, period, url, detail, points = [] }) {
  return (
    <div className="entry">
      <div className="entry-head">
        <div>
          <h3>{url ? <a href={url}>{role}</a> : role}</h3>
          {org && <span className="muted"> · {org}</span>}
          {location && <span className="muted"> · {location}</span>}
        </div>
        {period && <span className="muted">{period}</span>}
      </div>
      {detail && <p className="detail"><RichText text={detail} /></p>}
      {points.length > 0 && (
        <ul>
          {points.map((p, i) => <li key={i}><RichText text={p} /></li>)}
        </ul>
      )}
    </div>
  );
}
