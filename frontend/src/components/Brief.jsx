import { useState } from 'react'
import { consultation } from '../catalog.json'
import { Send } from 'lucide-react'

export default function Brief({ services, choice, setChoice }) {
  const [today] = useState(() =>
    new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Moscow' }),
  )
  const [message, setMessage] = useState('')
  const [pending, setPending] = useState(false)
  async function submit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const body = new FormData(form)
    setPending(true)
    setMessage('')
    try {
      const session = await fetch('/api/session/?history=0').then((r) =>
        r.json(),
      )
      const response = await fetch('/api/requests/', {
        method: 'POST',
        body,
        headers: { 'X-CSRFToken': session.csrf },
      })
      const data = await response.json()
      if (data.errors) {
        setMessage(Object.values(data.errors).flat().join(' '))
        return
      }
      if (!response.ok || !data.id) throw new Error('Invalid response')
      form.reset()
      setChoice(consultation)
      setMessage(
        'Заявка №' +
          data.id +
          ' получена. Свяжемся с вами для уточнения деталей.',
      )
    } catch {
      setMessage(
        'Не удалось отправить заявку. Данные остались в форме. Попробуйте ещё раз.',
      )
    } finally {
      setPending(false)
    }
  }
  return (
    <section id="contact" className="split">
      <div>
        <h2>
          Обсудим
          <br />
          проект<span>?</span>
        </h2>
        <p>
          Опишите задачу своими словами. Например, «Хочу показать прайс и
          принимать заявки на ремонт».
        </p>
      </div>
      <form onSubmit={submit} onChange={() => setMessage('')}>
        <label className="wide">
          Услуга или пакет
          <select
            name="service"
            disabled={pending}
            value={choice}
            onChange={(e) => setChoice(e.target.value)}
          >
            {[consultation, ...services].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <label className="wide">
          ФИО
          <input
            maxLength={150}
            name="name"
            disabled={pending}
            autoComplete="name"
            required
            pattern={'.*\\S.*'}
            placeholder="Как к вам обращаться?"
          />
        </label>
        <label>
          Телефон
          <input
            type="tel"
            name="phone"
            disabled={pending}
            autoComplete="tel"
            required
            pattern={'(?=(?:.*[0-9]){7})[+0-9 \\(\\)\\-]{7,24}'}
            placeholder="+7 900 000 00 00"
          />
        </label>
        <label>
          Электронная почта
          <input
            type="email"
            name="email"
            disabled={pending}
            autoComplete="email"
            required
            placeholder="name@example.com"
          />
        </label>
        <label className="wide">
          Желаемая дата начала
          <input
            type="date"
            name="date"
            disabled={pending}
            required
            min={today}
          />
        </label>
        <label className="wide">
          Комментарий (необязательно)
          <textarea
            rows="3"
            maxLength={3000}
            name="comment"
            disabled={pending}
            placeholder="Что хотите сделать?"
          />
        </label>
        <small className="wide" role="status">
          {message}
        </small>
        <button disabled={pending} className="primary wide">
          {pending ? 'Отправляем…' : 'Отправить заявку'} <Send size={18} />
        </button>
      </form>
    </section>
  )
}
