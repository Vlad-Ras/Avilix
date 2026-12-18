import { useState } from 'react'
import {
  ArrowDownRight,
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  Menu,
  X,
  Monitor,
  Database,
  CodeXml,
  Plus,
  Minus,
} from 'lucide-react'
import '@fontsource-variable/unbounded'
import '@fontsource-variable/golos-text'
import Artwork from './components/Artwork'
import Brief from './components/Brief'
import './App.css'

const nav = {
  projects: 'Проекты',
  services: 'Услуги',
  packages: 'Пакеты',
  about: 'О студии',
  contact: 'Контакты',
}
const services = [
  {
    name: 'Разработка сайтов',
    price: 'от 15 000 ₽',
    icon: Monitor,
    text: 'Проектируем структуру, рисуем макет и собираем адаптивный сайт. Вы получаете готовые страницы и формы для приёма заявок.',
  },
  {
    name: 'Разработка ПО',
    price: '25 000 ₽',
    icon: CodeXml,
    text: 'Переносим ручные операции в программу. Например, объединяем заказы, статусы и отчёты в одном окне. Передаём исходный код и инструкцию.',
  },
  {
    name: 'Базы данных',
    price: '30 000 ₽',
    icon: Database,
    text: 'Связываем клиентов, товары и заказы, чтобы не вводить одни и те же данные дважды. Передаём схему, описание таблиц и помогаем с запуском.',
  },
]
const projects = [
  {
    name: 'NO LIMIT',
    image: 'no-limit',
    type: 'Видеохостинг',
    text: 'Площадка для райдеров. Здесь можно будет публиковать видео тренировок, смотреть соревнования и обсуждать технику трюков с другими спортсменами.',
  },
  {
    name: 'NORTH',
    image: 'north',
    type: 'Интернет-магазин',
    text: 'Магазин снаряжения для походов. Сравнить вес и вместимость палаток, собрать корзину и оформить заказ можно будет прямо с телефона.',
  },
]
const packs = [
  {
    name: 'Первый сайт',
    price: 'от 15 000 ₽',
    text: 'Одна страница с описанием компании, услугами, контактами и формой заявки.',
  },
  {
    name: 'Учёт заказов',
    price: 'от 55 000 ₽',
    text: 'Программа для сотрудников и база данных. В каждой карточке клиента собраны его заказы, суммы и статусы.',
  },
]
function Brand() {
  return (
    <a className="brand" href="#top">
      <img src="/avilix.webp" alt="" />
      AVILIX
    </a>
  )
}
function Links({ close }) {
  return Object.entries(nav).map(([id, name]) => (
    <a key={id} href={'#' + id} onClick={close}>
      {name}
    </a>
  ))
}
function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === 'Escape') setOpen(false)
      }}
    >
      <Brand />
      <nav className={open ? 'open' : ''}>
        <Links close={() => setOpen(false)} />
      </nav>
      <a className="outline" href="#contact" onClick={() => setOpen(false)}>
        Оставить заявку <ArrowUpRight size={17} />
      </a>
      <button
        className="menu"
        aria-label="Меню"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  )
}
function Slides({ items, project = false, choose }) {
  const [index, setIndex] = useState(0)
  const item = items[index]
  const move = (step) => setIndex((index + step + items.length) % items.length)
  return (
    <div className={'slider ' + (project ? 'project' : 'pack')}>
      <div key={item.name} className="slide" aria-live="polite">
        {project && (
          <img
            className="poster"
            src={'/' + item.image + '.webp'}
            alt={'Логотип ' + item.name}
          />
        )}
        <div className="copy">
          {project && <small>{item.type} · В разработке</small>}
          <h3>{item.name}</h3>
          <p>{item.text}</p>
          {!project && (
            <>
              <strong>{item.price}</strong>
              <a href="#contact" onClick={() => choose(item.name)}>
                Выбрать пакет <ArrowDownRight size={18} />
              </a>
            </>
          )}
        </div>
      </div>
      <div className="controls">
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
function App() {
  const [detail, setDetail] = useState(null)
  const [choice, choose] = useState('Нужна консультация')
  return (
    <div className="wrap" id="top">
      <Header />
      <main>
        <section className="hero">
          <div className="intro">
            <div className="eyebrow">Студия разработки</div>
            <h1>
              Сайты и сервисы
              <br />
              <span>для бизнеса</span>
            </h1>
            <p>
              Создаём сайты, веб-приложения и системы учёта для предпринимателей
              и небольших компаний.
            </p>
            <div className="actions">
              <a className="primary" href="#contact">
                Обсудить проект <ArrowUpRight size={20} />
              </a>
              <a href="#projects">
                Наши работы <ArrowDownRight size={19} />
              </a>
            </div>
          </div>
          <Artwork />
        </section>
        <section id="projects">
          <h2>Наши проекты</h2>
          <Slides items={projects} project />
        </section>
        <section id="services">
          <h2>Услуги</h2>
          {services.map(({ name, icon: Icon, price, text }) => (
            <div key={name} className="service">
              <button
                aria-expanded={detail === name}
                onClick={() => setDetail(detail === name ? null : name)}
              >
                <Icon />
                <b>{name}</b>
                <strong>{price}</strong>
                {detail === name ? <Minus /> : <Plus />}
              </button>
              {detail === name && (
                <div className="desc">
                  <p>{text}</p>
                  <a href="#contact" onClick={() => choose(name)}>
                    Обсудить услугу <ArrowDownRight size={17} />
                  </a>
                </div>
              )}
            </div>
          ))}
        </section>
        <section id="packages">
          <h2>Пакеты</h2>
          <Slides items={packs} choose={choose} />
        </section>
        <section className="split" id="about">
          <h2>О студии</h2>
          <div>
            <h3>Разработка с оплатой за проект</h3>
            <p>
              Avilix — небольшая студия. Мы помогаем запустить первый сайт,
              начать принимать заказы онлайн или заменить несколько таблиц одной
              системой учёта.
            </p>
            <p>
              До начала работы согласуем состав первой версии, стоимость и
              критерии приёмки. Нанимать разработчика в штат ради одной задачи
              не придётся.
            </p>
          </div>
        </section>
        <Brief
          services={[...services, ...packs].map((s) => s.name)}
          choice={choice}
          setChoice={choose}
        />
      </main>
      <footer>
        <Brand />
        <Links />
      </footer>
    </div>
  )
}
export default App
