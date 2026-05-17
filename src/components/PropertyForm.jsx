import { useState } from 'react'
import { supabase } from '../supabaseClient'

// 物件の新規登録・編集フォーム（モーダル）
// initialData が null なら新規登録モード、object なら編集モード
export default function PropertyForm({ initialData, onSuccess, onCancel }) {
  const isEditing = initialData !== null

  const [formData, setFormData] = useState({
    name:   initialData?.name   ?? '',
    rent:   initialData?.rent   ?? '',
    area:   initialData?.area   ?? '',
    layout: initialData?.layout ?? '',
  })
  const [error, setError]     = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    const payload = {
      name:   formData.name,
      rent:   Number(formData.rent),
      area:   formData.area,
      layout: formData.layout,
    }

    if (isEditing) {
      // 既存物件の更新（user_idはRLSが保護するため変更不要）
      const { error } = await supabase
        .from('properties')
        .update(payload)
        .eq('id', initialData.id)

      if (error) {
        setError('更新に失敗しました: ' + error.message)
      } else {
        onSuccess()
      }
    } else {
      // 新規物件の登録（user_idはRLSのINSERTポリシーで認証済みUIDと照合される）
      const { data: { user } } = await supabase.auth.getUser()
      const { error } = await supabase
        .from('properties')
        .insert({ ...payload, user_id: user.id })

      if (error) {
        setError('登録に失敗しました: ' + error.message)
      } else {
        onSuccess()
      }
    }

    setLoading(false)
  }

  // モーダル背景クリックで閉じる
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onCancel()
  }

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div className="modal-card">
        <div className="modal-header">
          <h2 className="modal-title">{isEditing ? '物件を編集' : '物件を登録'}</h2>
          <button className="modal-close" onClick={onCancel} aria-label="閉じる">✕</button>
        </div>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="name">物件名</label>
            <input
              id="name"
              name="name"
              type="text"
              className="form-input"
              value={formData.name}
              onChange={handleChange}
              placeholder="例：渋谷ヒルズマンション 301号室"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="rent">家賃（円）</label>
            <input
              id="rent"
              name="rent"
              type="number"
              className="form-input"
              value={formData.rent}
              onChange={handleChange}
              placeholder="例：150000"
              min={1}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="area">エリア</label>
            <input
              id="area"
              name="area"
              type="text"
              className="form-input"
              value={formData.area}
              onChange={handleChange}
              placeholder="例：東京都渋谷区"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="layout">間取り</label>
            <input
              id="layout"
              name="layout"
              type="text"
              className="form-input"
              value={formData.layout}
              onChange={handleChange}
              placeholder="例：1LDK"
              required
            />
          </div>

          <div className="form-actions">
            <button type="button" className="btn-cancel" onClick={onCancel}>
              キャンセル
            </button>
            <button type="submit" className="btn-primary btn-submit" disabled={loading}>
              {loading ? '処理中...' : isEditing ? '更新する' : '登録する'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
