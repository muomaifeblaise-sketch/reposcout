// Every endpoint called since the app opened, with its JSON
import { BASE, cache } from './api.js';

export default function ApiLog() {
  if (!cache.size) return <p className="status">No requests yet. Search for a user first.</p>;
  return [...cache].reverse().map(([path, data]) => (
    <details className="table" key={path}>
      <summary>GET {path}</summary>
      <code>{BASE + path}</code>
      <pre tabIndex="0">{JSON.stringify(data, null, 2)}</pre>
    </details>
  ));
}
