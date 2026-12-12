export default function CategoryCard({ category, onEdit, onRemove }) {
  return (
    <div className="cat-card">
      <span className="cat-icon">{category.icon}</span><b>{category.name}</b>
      {category.is_system ? <small className="muted">Predefined</small> : (
        <span className="actions">
          <button className="link" onClick={() => onEdit(category)}>Rename</button>
          <button className="link danger" onClick={() => onRemove(category)}>Remove</button>
        </span>
      )}
    </div>
  );
}
