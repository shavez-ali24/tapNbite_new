import { useState } from 'react';
import locations from '../../docs/seo/locations.json';
export default function LocationReview() {
  const [filter, set] = useState('');
  const query = filter.trim().toLowerCase();
  return (
    <section>
      <h2>Coverage review · Internal draft</h2>
      <p>
        These are research locations. No service area, customer or office is confirmed. Before publication,
        record support availability, local onboarding constraints and consent for any named example.
      </p>
      <label className="my-5 grid">
        Find a region or city
        <input type="search" value={filter} onChange={(e) => set(e.target.value)} />
      </label>
      {locations.map((region) => {
        const cities = region.cities.filter((c) =>
          [region.name, c.name, ...c.aliases].some((s) => s.toLowerCase().includes(query)),
        );
        if (!cities.length && !region.name.toLowerCase().includes(query)) return null;
        return (
          <details key={region.path} className="mb-3 rounded-xl bg-white p-4">
            <summary>
              {region.name} · {region.status}
            </summary>
            <p>{region.path}</p>
            <ul>
              {cities.map((c) => (
                <li key={c.path}>
                  {c.name} · <code>{c.path}</code>
                </li>
              ))}
            </ul>
          </details>
        );
      })}
    </section>
  );
}
