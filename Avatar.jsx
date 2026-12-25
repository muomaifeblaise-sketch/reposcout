import { useEffect, useState } from 'react';

// Shows the GitHub picture; falls back to the person's initial if it cannot load
export default function Avatar({ src, name, size }) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [src]);
  if (src && !failed)
    return <img className="avatar" src={src} alt="" width={size} height={size} onError={() => setFailed(true)} />;
  return (
    <span className="avatar initial" style={{ width: size, height: size, fontSize: size * 0.42 }} aria-hidden="true">
      {(name || '?')[0].toUpperCase()}
    </span>
  );
}
