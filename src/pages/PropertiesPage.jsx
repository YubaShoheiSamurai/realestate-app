import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabaseClient'
import PropertyCard from '../components/PropertyCard'

// ダミー物件データ
const dummyProperties = [
  { id: 1, name: '渋谷ヒルズマンション 301号室', rent: 180000, area: '東京都渋谷区', type: 'マンション' },
  { id: 2, name: '新宿グリーンハイツ 205号室', rent: 120000, area: '東京都新宿区', type: 'マンション' },
  { id: 3, name: '池袋サンライズアパート 102号室', rent: 95000, area: '東京都豊島区', type: 'アパート' },
  { id: 4, name: '横浜ベイビュー 408号室', rent: 150000, area: '神奈川県横浜市', type: 'マンション' },
  { id: 5, name: '恵比寿プレミアムタワー 512号室', rent: 250000, area: '東京都渋谷区', type: 'タワーマンション' },
  { id: 6, name: '品川シーサイドコート 301号室', rent: 135000, area: '東京都品川区', type: 'マンション' },
]

// 物件一覧画面
export default function PropertiesPage() {
  const [userEmail, setUserEmail] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    // ログイン中のユーザーメールアドレスを取得
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) setUserEmail(session.user.email)
    })
  }, [])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    navigate('/login')
  }

  return (
    <div className="properties-container">
      <header className="properties-header">
        <div className="header-left">
          <div className="header-logo">不動産管理</div>
          {userEmail && <span className="header-user">{userEmail}</span>}
        </div>
        <button className="btn-logout" onClick={handleLogout}>
          ログアウト
        </button>
      </header>

      <main className="properties-content">
        <div className="properties-section-header">
          <h2 className="properties-section-title">物件一覧</h2>
          <span className="properties-count">{dummyProperties.length}件</span>
        </div>
        <div className="properties-grid">
          {dummyProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </main>
    </div>
  )
}
