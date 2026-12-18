import { useState, useEffect } from 'react'

export default function Account() {
  const [session, setSession] = useState(null)
  const [open, setOpen] = useState(false)
  const [failed, setFailed] = useState(false)
  function refresh(history = false) {
    fetch(history ? '/api/session/' : '/api/session/?history=0')
      .then((response) => {
        if (!response.ok) throw new Error('Session unavailable')
        return response.json()
      })
      .then((data) => {
        setSession(data)
        setFailed(false)
      })
      .catch(() => setFailed(true))
  }
  useEffect(refresh, [])
  if (failed)
    return <button onClick={() => refresh(open)}>Повторить загрузку</button>
  if (!session?.user) return <a href="/login/">Войти</a>
  return (
    <div
      className="profile"
      onKeyDown={(e) => {
        if (e.key === 'Escape') setOpen(false)
      }}
    >
      <button
        onClick={() => {
          if (!open) refresh(true)
          setOpen(!open)
        }}
        aria-expanded={open}
      >
        Кабинет
      </button>
      {open && (
        <div className="history">
          <b>{session.user}</b>
          {!session.requests && <p>Загружаем заявки…</p>}
          {session.requests?.length === 0 && <p>Пока нет заявок</p>}
          {session.requests?.map((r) => (
            <p key={r.id}>
              №{r.id} · {r.service} · {r.status}
            </p>
          ))}
          <form action="/logout/" method="post">
            <input
              type="hidden"
              name="csrfmiddlewaretoken"
              value={session.csrf}
            />
            <button>Выйти</button>
          </form>
        </div>
      )}
    </div>
  )
}
