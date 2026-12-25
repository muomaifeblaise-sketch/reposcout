import { useEffect, useState } from 'react';
import SearchBar from './SearchBar.jsx';
import Home, { recent } from './Home.jsx';
import logo from './logo.png';
import Profile from './Profile.jsx';
import RepoList from './RepoList.jsx';
import RepoDetails from './RepoDetails.jsx';
import ApiLog from './ApiLog.jsx';
import Nav from './Nav.jsx';

// Addresses: #/  #/u/name  #/u/name/repos  #/u/name/repos/project  #/api
const readRoute = () => location.hash.split('/').slice(1).map(decodeURIComponent);

export default function App() {
  const [route, setRoute] = useState(readRoute);
  const [lastUser, setLastUser] = useState(() => recent()[0] || '');
  useEffect(() => {
    const change = () => {
      setRoute(readRoute());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', change);
    return () => window.removeEventListener('hashchange', change);
  }, []);

  const [kind, name, section, repo] = route;
  const user = kind === 'u' ? name : '';
  useEffect(() => {
    if (user) setLastUser(user);
  }, [user]);

  const need = kind === 'profile' || kind === 'projects';
  const page =
    kind === 'api' ? 'api' : kind === 'profile' ? 'profile' : kind === 'projects' ? 'repos' : !user ? 'search' : section === 'repos' ? 'repos' : 'profile';
  const title = {
    search: 'Discover',
    profile: 'Profile',
    repos: repo || 'Projects',
    api: 'API responses',
  }[page];

  return (
    <>
      <Nav page={page} user={user || lastUser} />
      <main>
        <a className="brand" href="#/">
          <img src={logo} alt="" width="36" height="36" />
          RepoScout
        </a>
        <header>
          {page !== 'search' && (
            <button className="back" onClick={() => history.back()} aria-label="Go back">
              ←
            </button>
          )}
          <h1>{title}</h1>
        </header>
        {page === 'search' && <Home />}
        {need && (
          <section className="box">
            <h2>{kind === 'profile' ? 'Whose profile do you want to see?' : 'Whose projects do you want to see?'}</h2>
            <p>Enter a GitHub username to open it.</p>
            <SearchBar />
          </section>
        )}
        {!need && page === 'profile' && <Profile key={user} user={user} />}
        {!need && page === 'repos' && !repo && <RepoList key={user} user={user} />}
        {page === 'repos' && repo && <RepoDetails user={user} repo={repo} />}
        {page === 'api' && <ApiLog />}
      </main>
    </>
  );
}
