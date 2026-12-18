import { useState, useEffect } from 'react'
import { ArrowDownRight, ArrowLeft, ArrowRight } from 'lucide-react'

export default function Slides({ items, project = false, choose }) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(
    () => matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [hover, setHover] = useState(false)
  useEffect(() => {
    if (paused || hover) return
    const timer = setInterval(
      () => setIndex((i) => (i + 1) % items.length),
      8000,
    )
    return () => clearInterval(timer)
  }, [paused, hover, items.length])
  const item = items[index]
  const move = (step) =>
    setIndex((i) => (i + step + items.length) % items.length)
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={(e) => {
        if (e.target.matches(':focus-visible') && !e.target.matches('.pause'))
          setPaused(true)
      }}
      className={'slider ' + (project ? 'project' : 'pack')}
    >
      <div
        key={item.name}
        className="slide"
        aria-live={paused ? 'polite' : 'off'}
      >
        {project && <img className="poster" src={item.photo} alt={item.alt} />}
        <div className="copy">
          {project && <small>{item.type}</small>}
          <h3>{item.name}</h3>
          <p>{item.text}</p>
          {project && (
            <a href={'/projects#' + item.image}>
              О проекте <ArrowDownRight size={18} />
            </a>
          )}
          {!project && (
            <>
              <strong>{item.price}</strong>
              <a
                href={
                  choose
                    ? '#contact'
                    : '/request?service=' + encodeURIComponent(item.name)
                }
                onClick={() => choose?.(item.name)}
              >
                Выбрать пакет <ArrowDownRight size={18} />
              </a>
            </>
          )}
        </div>
      </div>
      <div className="controls">
        <button
          aria-label={
            paused ? 'Включить смену слайдов' : 'Остановить смену слайдов'
          }
          className="pause"
          onClick={() => setPaused(!paused)}
        >
          {paused ? 'Авто' : 'Пауза'}
        </button>
        <button aria-label="Назад" onClick={() => move(-1)}>
          <ArrowLeft />
        </button>
        <span>
          {index + 1} / {items.length}
        </span>
        <button aria-label="Вперёд" onClick={() => move(1)}>
          <ArrowRight />
        </button>
      </div>
    </div>
  )
}
