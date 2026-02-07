import { getSortedPostsData } from '../lib/posts';

export default function Home() {
  const allPosts = getSortedPostsData();

  return (
    <main style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>Mi Blog con Decap CMS</h1>
      <hr />
      <ul>
        {allPosts.map(({ id, title }) => (
          <li key={id} style={{ marginBottom: '1rem' }}>
            <strong>{title}</strong>
            <br />
            <small>ID del archivo: {id}</small>
          </li>
        ))}
      </ul>
    </main>
  );
}