import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabaseClient'
import PropertyCard from '../components/PropertyCard'
import PropertyForm from '../components/PropertyForm'

// 物件一覧画面
export default function PropertiesPage() {
  const [properties, setProperties]         = useState([])
  const [loading, setLoading]               = useState(true)
  const [error, setError]                   = useState('')
  const [userEmail, setUserEmail]           = useState('')
  const [showForm, setShowForm]             = useState(false)
  // null = 新規登録モード、property object = 編集モード
  const [editingProperty, setEditingProperty] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) setUserEmail(session.user.email)
    })
    fetchProperties()
  }, [])

  // Supabaseから自分の物件一覧を取得（RLSにより他ユーザーの物件は返ってこない）
  const fetchProperties = async () => {
    setLoading(true)
    setError('')
    const { data, error } = await supabase
      .from('properties')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      setError('物件データの取得に失敗しました')
    } else {
      setProperties(data)
    }
    setLoading(false)
  }

  // 物件を削除
  const handleDelete = async (id) => {
    if (!window.confirm('この物件を削除しますか？')) return

    const { error } = await supabase
      .from('properties')
      .delete()
      .eq('id', id)

    if (error) {
      setError('削除に失敗しました')
    } else {
      // 再フェッチせず、ローカルのstateから削除して即時反映
      setProperties((prev) => prev.filter((p) => p.id !== id))
    }
  }

  // 編集ボタンクリック時: 対象物件をセットしてフォームを開く
  const handleEdit = (property) => {
    setEditingProperty(property)
    setShowForm(true)
  }

  // 新規登録ボタンクリック時: 編集データをリセットしてフォームを開く
  const handleAddNew = () => {
    setEditingProperty(null)
    setShowForm(true)
  }

  const handleFormClose = () => {
    setShowForm(false)
    setEditingProperty(null)
  }

  // フォームの登録・更新成功後に一覧を再取得
  const handleFormSuccess = () => {
    handleFormClose()
    fetchProperties()
  }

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
        <div className="header-right">
          <button className="btn-add" onClick={handleAddNew}>
            + 物件を登録
          </button>
          <button className="btn-logout" onClick={handleLogout}>
            ログアウト
          </button>
        </div>
      </header>

      <main className="properties-content">
        <div className="properties-section-header">
          <h2 className="properties-section-title">物件一覧</h2>
          {!loading && (
            <span className="properties-count">{properties.length}件</span>
          )}
        </div>

        {error && <div className="error-message">{error}</div>}

        {loading ? (
          <div className="list-loading">読み込み中...</div>
        ) : properties.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">🏠</div>
            <div className="empty-state-text">登録された物件はありません</div>
            <button className="btn-primary btn-add-first" onClick={handleAddNew}>
              最初の物件を登録する
            </button>
          </div>
        ) : (
          <div className="properties-grid">
            {properties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </main>

      {/* 新規登録・編集モーダル */}
      {showForm && (
        <PropertyForm
          initialData={editingProperty}
          onSuccess={handleFormSuccess}
          onCancel={handleFormClose}
        />
      )}
    </div>
  )
}
