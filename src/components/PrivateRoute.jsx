import { useState, useEffect } from 'react'
import { Navigate } from 'react-router-dom'
import { supabase } from '../supabaseClient'

// 認証済みユーザーのみアクセス可能なルートガード
// 未ログインの場合はログイン画面にリダイレクトする
export default function PrivateRoute({ children }) {
  const [session, setSession] = useState(undefined) // undefined = セッション確認中

  useEffect(() => {
    // 現在のセッションを取得
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
    })

    // 認証状態の変化を監視（ログアウト時などに即時対応）
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
    })

    return () => subscription.unsubscribe()
  }, [])

  // セッション確認中はローディングを表示
  if (session === undefined) {
    return <div className="loading-container">読み込み中...</div>
  }

  // 未ログインの場合はログイン画面へリダイレクト
  if (!session) {
    return <Navigate to="/login" replace />
  }

  return children
}
