export default function ListeFruits({ items }) {
  return (
    <section>
      <h2>Liste de fruits :</h2>
      <ul>
        {items.map((fruit) => (
          <li key={fruit}>{fruit}</li>
        ))}
      </ul>
    </section>
  );
}