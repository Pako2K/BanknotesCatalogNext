import "./country-stats.css";

/** Reserved area for the statistics of the current selection (to be defined). */
export function CountryStats() {
  return (
    <aside className="country-stats" aria-labelledby="country-stats-title">
      <h2 id="country-stats-title">Statistics</h2>
      <p>Figures for this selection will appear here.</p>
    </aside>
  );
}
