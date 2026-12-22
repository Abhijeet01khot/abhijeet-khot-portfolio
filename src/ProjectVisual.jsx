import React from 'react';

export const findings = {
  stocksight: (
    <>
      The simulator compares up to ten daily checks per store using hypothetical labor costs and intervention success rates.
      {' '}The four-page Power BI report covers inspection results, shelf availability, hidden demand and staffing trade-offs.
      <br />
      <a className="text-link" href="https://raw.githubusercontent.com/Abhijeet01khot/retail-stockout-risk-inventory-analytics/main/powerbi/StockSight-Executive.pbix">Download Power BI report (.pbix)</a>
      {' · '}
      <a className="text-link" href="https://github.com/Abhijeet01khot/retail-stockout-risk-inventory-analytics/blob/main/output/pdf/StockSight-Case-Study.pdf">View case study</a>
    </>
  ),
  'f1-performance-intelligence': 'Python loads race data from the Jolpica API into MySQL. Seven analytical views support the season analysis, and a seven-page Power BI report lets readers explore standings, qualifying and sprint results.',
  'intellireport-ai': 'The review dashboard lets a reader inspect feedback on an existing document. For new reports, separate agents handle outlining, drafting, checking and citation before the report is exported.',
  retailpulse: 'Raw synthetic orders enter the bronze layer. PySpark cleans and validates records in silver. Gold aggregates those records so that SQL queries can answer business questions using consistent inputs.',
  classoptima: 'I added controls for filtering the weekly timetable and inspecting a single class slot. Conflict highlighting helps a reviewer spot overlapping assignments while staying in the timetable view.',
  'restaurant-analysis': 'North Indian cuisine appeared in 41.46% of the 9,551 records, followed by Chinese at 28.64%. A restaurant can list several cuisines, so these shares can overlap.',
};

export function ProjectVisual({ project }) {
  switch (project.id) {
    case 'stocksight':
      return (
        <figure className="artifact">
          <div className="cuisines">
            {[['LightGBM', 45.21], ['Logistic regression', 39.83], ['28-day history', 34.29], ['Morning bestsellers', 26.99]].map(([name, rate]) => (
              <div key={name}>
                <small>{name} · {rate}%</small>
                <meter aria-label={name + ' precision'} min="0" max="100" value={rate} />
              </div>
            ))}
          </div>
          <figcaption>Share of checks that identified a stockout · June 26 to July 2, 2024</figcaption>
        </figure>
      );
    case 'insightforge-ai':
      return (
        <figure className="artifact">
          <img src="/images/insightforge-dashboard.png" alt="InsightForge dashboard showing the spreadsheet upload form beside a completed sample.csv analysis with three rows and three columns." />
          <figcaption>Upload a spreadsheet, reopen its findings, or download the PDF from Saved analyses.</figcaption>
        </figure>
      );
    case 'intellireport-ai':
      return <figure className="artifact"><img src="/images/report-review.png" alt="IntelliReport AI document review results" /><figcaption>Document review · Application screenshot</figcaption></figure>;
    case 'f1-performance-intelligence':
      return (
        <figure className="artifact">
          <img src="/images/f1-season-overview.png" alt="Power BI season overview comparing 2025 Formula 1 driver and constructor standings" />
          <figcaption>2025 season overview · Power BI dashboard</figcaption>
        </figure>
      );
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
