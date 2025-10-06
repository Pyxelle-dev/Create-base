export default function CarteProfil({ nom, image, bio }) {
  return (
    <div style={{
      border: "1px solid #e5e7eb",
      borderRadius: 12,
      padding: 12,
      width: 240,
      textAlign: "center",
      boxShadow: "0 1px 3px rgba(0,0,0,.06)",
      margin: 10
    }}>
      <img src={image} alt={nom} style={{ width: 80, height: 80, borderRadius: "50%", objectFit: "cover" }} />
      <h3>{nom}</h3>
      <p style={{ fontSize: ".9rem", color: "#555" }}>{bio}</p>
    </div>
  );
}
