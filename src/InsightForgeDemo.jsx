import React, {useState} from 'react';
import {Link} from 'react-router-dom';
import sample from './insightforge-sample.csv?raw';
import './insightforge-demo.css';

const rows = sample.trim().split(/\r?\n/).slice(1).map(line => {
  const [Product, Region, revenue] = line.split(',');
  return {Product, Region, Revenue: Number(revenue)};
});
const number = new Intl.NumberFormat('en-US');

export default function InsightForgeDemo() {
  const [dimension, setDimension] = useState('Product');
  const [region, setRegion] = useState('All');
  const visible = rows.filter(row => region === 'All' || row.Region === region);
  const total = visible.reduce((sum, row) => sum + row.Revenue, 0);
  const groups = new Map();
  for (const row of visible) {
    groups.set(row[dimension], (groups.get(row[dimension]) || 0) + row.Revenue);
  }
  const ranked = [...groups].sort((a, b) => b[1] - a[1]);
  const [leader, amount] = ranked[0];
  const share = (100 * amount / total).toLocaleString('en-US', {maximumFractionDigits: 1});

  return <main className="if-demo wrap">
    <Link to="/projects/insightforge-ai">← InsightForge AI project</Link>
    <h1>Revenue explorer</h1>
    <p>Explore the three transactions in <code>sample.csv</code>. Change the region or grouping to see how the results change.</p>
    <div className="if-controls">
      <label>Region<select value={region} onChange={e => setRegion(e.target.value)}>
        <option value="All">All regions</option>
        {[...new Set(rows.map(row => row.Region))].map(value => <option key={value}>{value}</option>)}
      </select></label>
      <label>Group bars by<select value={dimension} onChange={e => setDimension(e.target.value)}>
        <option>Product</option><option>Region</option>
      </select></label>
    </div>
    <div className="if-panels">
      <section><h2>Revenue by {dimension.toLowerCase()}</h2>
        <dl className="if-bars">{ranked.map(([name, value]) => <div key={name}>
          <dt>{name}<strong>{number.format(value)}</strong></dt>
          <dd><span style={{width: (100 * value / amount) + '%'}} /></dd>
        </div>)}</dl>
      </section>
      <section aria-live="polite"><h2>Total revenue</h2>
        <strong className="if-total">{number.format(total)}</strong>
        <p>{visible.length} of {rows.length} transactions</p>
        <p>{leader} accounts for {share}% of revenue in this selection.</p>
      </section>
    </div>
    <section><h2>Source transactions</h2>
      <table><thead><tr><th>Product</th><th>Region</th><th>Revenue</th></tr></thead>
      <tbody>{visible.map(row => <tr key={row.Product}><td>{row.Product}</td><td>{row.Region}</td><td>{number.format(row.Revenue)}</td></tr>)}</tbody></table>
    </section>
  </main>;
}
