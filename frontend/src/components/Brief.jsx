import { useState } from 'react'
import { ArrowDownToLine } from 'lucide-react'

export default function Brief({ services, choice, setChoice }) {
  const [today] = useState(() => new Date().toLocaleDateString('sv-SE'))
  const [saved, setSaved] = useState(false)
  function download(event) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const content = Array.from(
      fields,
      ([key, value]) => key + ': ' + value,
    ).join('\n')
    const link = document.createElement('a')
    link.href = URL.createObjectURL(
      new Blob(['Avilix — заявка\n' + content], {
        type: 'text/plain;charset=utf-8',
      }),
    )
    link.download = 'Avilix-заявка.txt'
    link.click()
    setTimeout(() => URL.revokeObjectURL(link.href), 1000)
    setSaved(true)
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
      <form onSubmit={download} onChange={() => setSaved(false)}>
        <label className="wide">
          Услуга или пакет
          <select
            name="Услуга"
            value={choice}
            onChange={(e) => setChoice(e.target.value)}
          >
            {['Нужна консультация', ...services].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <label className="wide">
          ФИО
          <input
            name="ФИО"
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
            name="Телефон"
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
            name="Почта"
            autoComplete="email"
            required
            placeholder="name@example.com"
          />
        </label>
        <label className="wide">
          Желаемая дата начала
          <input type="date" name="Дата" required min={today} />
        </label>
        <label className="wide">
          Комментарий (необязательно)
          <textarea
            rows="3"
            name="Комментарий"
            placeholder="Что хотите сделать?"
          />
        </label>
        <small className="wide" role="status">
          {saved
            ? 'Черновик подготовлен. Данные не отправлялись.'
            : 'Пока можно только скачать черновик. Отправка в студию ещё не подключена.'}
        </small>
        <button className="primary wide">
          Скачать черновик <ArrowDownToLine size={18} />
        </button>
      </form>
    </section>
  )
}
