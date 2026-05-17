// 物件情報を表示するカードコンポーネント
export default function PropertyCard({ property }) {
  return (
    <div className="property-card">
      <div className="property-card-top">
        <span className="property-type-badge">{property.type}</span>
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
    </div>
  )
}
