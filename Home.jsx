import SearchBar from './SearchBar.jsx';
import Avatar from './Avatar.jsx';
import useApi from './useApi.js';
import logo from './logo.png';

const PEOPLE = [['torvalds', 'Linux and Git'], ['gaearon', 'React ecosystem'], ['sindresorhus', 'Open-source packages'], ['github', 'GitHub’s own projects']];
const FEATURES = [
  ['Profile overview', 'Followers, stars, languages and recent activity on one screen.'],
  ['Project explorer', 'Filter by language, search by name and sort by stars.'],
  ['Commit history', 'Open any project to read its latest commits.'],
];

// Picture and name come from the GitHub API
function Person({ user, about }) {
  const { data } = useApi(`/users/${user}`);
  return (
    <a className="box person" href={`#/u/${user}`}>
      <Avatar src={data?.avatar_url} name={user} size={56} />
      <strong>{data?.name || user}</strong>
      <span>{about}</span>
    </a>
  );
}

export const recent = () => {
  try { return JSON.parse(localStorage.getItem('rs-recent')) || []; } catch { return []; }
};

export default function Home() {
  const seen = recent();
  return (
    <>
      <section className="box hero">
        <div>
          <h2>See what any developer has built</h2>
          <p>Enter a GitHub username to explore their projects, languages and commits.</p>
          <SearchBar />
          {seen.length > 0 && (
            <p className="chips">Recent {seen.map((u) => <a key={u} href={`#/u/${encodeURIComponent(u)}`}>{u}</a>)}</p>
          )}
        </div>
        <img src={logo} alt="" width="128" height="128" />
      </section>
      <h2>Popular profiles</h2>
      <div className="grid four">
        {PEOPLE.map(([u, about]) => (
          <Person key={u} user={u} about={about} />
        ))}
      </div>
      <div className="grid three">
        {FEATURES.map(([title, text], i) => (
          <section key={title} className="box feature" style={{ '--c': ['#8ecdf2', '#6b79fb', '#ffaf55'][i] }}>
            <h2>{title}</h2>
            <p>{text}</p>
          </section>
        ))}
      </div>
    </>
  );
}
