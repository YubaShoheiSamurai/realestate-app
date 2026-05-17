// 物件情報を表示するカードコンポーネント
// onEdit: 編集ボタンクリック時のコールバック
// onDelete: 削除ボタンクリック時のコールバック
export default function PropertyCard({ property, onEdit, onDelete }) {
  return (
    <div className="property-card">
      <div className="property-card-top">
        <span className="property-type-badge">{property.layout}</span>
        <div className="property-name">{property.name}</div>
      </div>

      <div className="property-divider" />

      <div className="property-rent-label">月額家賃</div>
      <div className="property-rent">
        ¥{property.rent.toLocaleString()}
        <span className="property-rent-unit">/ 月</span>
      </div>

      <div className="property-area">
        <span className="area-icon">📍</span>
        <span>{property.area}</span>
      </div>

      <div className="property-actions">
        <button className="btn-edit" onClick={() => onEdit(property)}>
          編集
        </button>
        <button className="btn-delete" onClick={() => onDelete(property.id)}>
          削除
        </button>
      </div>
    </div>
  )
}
