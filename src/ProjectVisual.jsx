import React from 'react';

export const findings = {
  'intellireport-ai': 'The review dashboard lets a reader inspect feedback on an existing document. For new reports, separate agents handle outlining, drafting, checking and citation before the report is exported.',
  retailpulse: 'Raw synthetic orders enter the bronze layer. PySpark cleans and validates records in silver. Gold aggregates those records so that SQL queries can answer business questions using consistent inputs.',
  classoptima: 'I added controls for filtering the weekly timetable and inspecting a single class slot. Conflict highlighting helps a reviewer spot overlapping assignments while staying in the timetable view.',
  'restaurant-analysis': 'North Indian cuisine appeared in 41.46% of the 9,551 records, followed by Chinese at 28.64%. A restaurant can list several cuisines, so these shares can overlap.',
};

export function ProjectVisual({ project }) {
  switch (project.id) {
    case 'intellireport-ai':
      return <figure className="artifact"><img src="/images/report-review.png" alt="IntelliReport AI document review results" /><figcaption>Document review · Application screenshot</figcaption></figure>;
    case 'retailpulse':
      return <figure className="artifact"><div className="layers">{['Bronze|Raw orders', 'Silver|Validated rows', 'Gold|SQL aggregates'].map(item => {
        const [layer, result] = item.split('|');
        return <div key={layer}><strong>{layer}</strong><small>{result}</small></div>;
      })}</div><figcaption>Order data through three pipeline layers</figcaption></figure>;
    case 'classoptima':
      return <figure className="artifact"><table className="schedule"><caption>Weekly timetable · Illustrative view</caption><thead><tr><th>Time</th><th>Monday</th><th>Tuesday</th></tr></thead><tbody><tr><th>09:00</th><td>Database lab</td><td>Algorithms</td></tr><tr><th>10:00</th><td>Networks</td><td>Database lab</td></tr></tbody></table><figcaption>Selected slot · Monday, 09:00 · Database lab</figcaption></figure>;
    case 'restaurant-analysis':
      return <figure className="artifact"><div className="cuisines">{[['North Indian',41.46],['Chinese',28.64],['Fast food',20.79]].map(([name,share]) => <div key={name}><small>{name} · {share}%</small><meter aria-label={name} min="0" max="50" value={share}/></div>)}</div><figcaption>Share of restaurants listing each cuisine</figcaption></figure>;
    default:
      return <div className="visual">{project.visual}</div>;
  }
}
