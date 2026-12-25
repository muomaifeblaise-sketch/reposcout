import { useState } from 'react';

export default function SearchBar() {
  const [name, setName] = useState('');
  const submit = (e) => {
    e.preventDefault();
    const user = name.trim().replace(/^@/, '');
    if (user) location.hash = `/u/${encodeURIComponent(user)}`;
  };
  return (
    <form className="search" onSubmit={submit} role="search">
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="GitHub username"
        aria-label="GitHub username"
        autoCapitalize="none"
        autoCorrect="off"
      />
      <button>Search</button>
    </form>
  );
}
