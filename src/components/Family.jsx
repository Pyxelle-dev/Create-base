import "./Family.css";

export default function Family({ members, title = "Ma famille" }) {
  return (
    <section className="family-card">
      <h3>📚 {title} :</h3>
      <ul>
        {members.map((m) => (
          <li className="member" key={m.id}>
            <span className="emoji">{m.emoji}</span>{" "}
            <strong>{m.name}</strong> a {m.age} ans
          </li>
        ))}
      </ul>
    </section>
  );
}