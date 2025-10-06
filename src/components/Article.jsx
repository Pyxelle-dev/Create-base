import "./Article.css";

function Article({titre, contenu}) {
  return (
    <div className="article">
      <h2>{titre}</h2>
      <p>{contenu}</p>
    </div>
  );
}

export default Article;