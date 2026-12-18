import { useState } from 'react'
import { ArrowDownRight, ArrowUpRight, Menu, X } from 'lucide-react'
import '@fontsource-variable/unbounded'
import '@fontsource-variable/golos-text'
import Artwork from './components/Artwork'
import Brief from './components/Brief'
import catalogData from './catalog.json'
import Services from './components/Services'
import Slides from './components/Slides'
import Account from './components/Account'
import './App.css'

const { services, packs, projects, consultation } = catalogData
const options = [...services, ...packs].map((item) => item.name)

const nav = {
  projects: 'Проекты',
  services: 'Услуги',
  packages: 'Пакеты',
  about: 'О студии',
  contacts: 'Контакты',
}
function Brand() {
  return (
    <a className="brand" href="/">
      <img src="/avilix.webp" alt="" />
      AVILIX
    </a>
  )
}
function Links({ close }) {
  return Object.entries(nav).map(([id, name]) => (
    <a
      key={id}
      href={'/' + id}
      aria-current={route === id ? 'page' : undefined}
      onClick={close}
    >
      {name}
    </a>
  ))
}
const route = location.pathname.slice(1)
const home = !route
const title = route === 'request' ? 'Заказать проект' : nav[route]
if (title) document.title = title + ' — Avilix'

function Contacts() {
  const url = encodeURIComponent(location.origin + '/')
  return (
    <div className="reach">
      <small>Учебные контакты</small>
      <a href="tel:+70000000000">+7 (000) 000-00-00</a>
      <a href="mailto:hello@avilix.example">hello@avilix.example</a>
      <span>Поделиться</span>
      <a
        href={'https://vk.com/share.php?url=' + url}
        target="_blank"
        rel="noreferrer"
      >
        ВКонтакте
      </a>
      <a
        href={'https://t.me/share/url?url=' + url}
        target="_blank"
        rel="noreferrer"
      >
        Telegram
      </a>
    </div>
  )
}

function Details() {
  return (
    <div className="details">
      <small>
        Учебные реквизиты · ООО «Авиликс» · ИНН 0000000000 · ОГРН 0000000000000
      </small>
      <small>Условный адрес · Петрозаводск, ул. Проектная, д. 1</small>
    </div>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === 'Escape') setOpen(false)
      }}
    >
      <Contacts />
      <Brand />
      <nav className={open ? 'open' : ''}>
        <Links close={() => setOpen(false)} />
        <Account />
      </nav>
      <a className="outline" href="/request" onClick={() => setOpen(false)}>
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
function App() {
  const catalog = route === 'services'
  const requested = new URLSearchParams(location.search).get('service')
  const [choice, choose] = useState(
    options.includes(requested) ? requested : consultation,
  )
  return (
    <div className="wrap" id="top">
      <Header />
      <main>
        {!home && (
          <div className="page-title">
            <a href="/">← Главная</a>
            <h1>{title}</h1>
          </div>
        )}
        {home && (
          <section className="hero">
            <div className="intro">
              <div className="eyebrow">Студия разработки</div>
              <h1>
                Сайты и сервисы
                <br />
                <span>для бизнеса</span>
              </h1>
              <p>
                Создаём сайты, веб-приложения и системы учёта для
                предпринимателей и небольших компаний.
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
        )}
        {home && (
          <section id="projects">
            <h2>Наши проекты</h2>
            <Slides items={projects} project />
          </section>
        )}
        {route === 'projects' &&
          projects.map((item) => (
            <section className="split case" id={item.image} key={item.image}>
              <img src={item.photo} alt={item.alt} />
              <div>
                <img className="mark" src={'/' + item.image + '.webp'} alt="" />
                <small>{item.type} · В разработке</small>
                <h2>{item.name}</h2>
                <p>{item.text}</p>
                <a className="outline" href="/request">
                  Обсудить похожий проект
                </a>
              </div>
            </section>
          ))}
        {(home || catalog) && <Services catalog={catalog} choose={choose} />}
        {(home || route === 'packages') && (
          <section id="packages">
            {home && <h2>Пакеты</h2>}
            <Slides items={packs} choose={home ? choose : undefined} />
          </section>
        )}
        {(home || route === 'about') && (
          <section className="split" id="about">
            <div>
              {home && <h2>О студии</h2>}
              <img
                src="/assets/studio.jpg"
                alt="Команда за обсуждением макетов"
                loading="lazy"
              />
            </div>
            <div>
              <h3>Разработка с оплатой за проект</h3>
              <p>
                Avilix — небольшая студия. Мы помогаем запустить первый сайт,
                начать принимать заказы онлайн или заменить несколько таблиц
                одной системой учёта.
              </p>
              <p>
                До начала работы согласуем состав первой версии, стоимость и
                критерии приёмки. Нанимать разработчика в штат ради одной задачи
                не придётся.
              </p>
            </div>
          </section>
        )}
        {home && (
          <div className="quick">
            <a href="/about">О студии</a>
            <a href="/services">Наши услуги</a>
            <a href="/contacts">Контакты</a>
          </div>
        )}
        {route === 'contacts' && (
          <section className="split address">
            <div>
              <h2>Avilix</h2>
              <p>
                Разрабатываем сайты и программы для малого бизнеса в
                Петрозаводске.
              </p>
            </div>
            <div>
              <p>Это учебный сайт. Адрес, телефон и реквизиты вымышлены.</p>
              <Contacts />
              <Details />
              <a className="primary" href="/request">
                Оставить заявку
              </a>
            </div>
          </section>
        )}
        {(home || route === 'request') && (
          <Brief services={options} choice={choice} setChoice={choose} />
        )}
      </main>
      <footer>
        <Brand />
        <Links />
        <a href="/request">Заказать проект</a>
        <Contacts />
        <Details />
      </footer>
    </div>
  )
}
export default App
