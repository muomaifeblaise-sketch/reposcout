export default function Status({ loading, error, retry }) {
  if (loading)
    return (
      <p className="status" role="status">
        Loading from GitHub…
      </p>
    );
  if (!error) return null;
  return (
    <div className="status error" role="alert">
      <p>{error}</p>
      <button onClick={retry}>Try again</button>
    </div>
  );
}
