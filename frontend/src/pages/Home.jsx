import { useState } from 'react'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { projects, services, options, initialService } from '../catalog.js'
import Artwork from '../components/Artwork'
import Brief from '../components/Brief'
import ServiceList from '../components/ServiceList'
import Slides from '../components/Slides'
import About from './About'
import Packages from './Packages'

export default function Home() {
  const [choice, choose] = useState(initialService)
  return (
    <>
      <section className="hero">
        <div className="intro">
          <div className="eyebrow">Студия разработки</div>
          <h1>
            Сайты и сервисы
            <br />
            <span>для бизнеса</span>
          </h1>
          <p>
            Создаём сайты, веб-приложения и системы учёта для предпринимателей и
            небольших компаний.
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
        <ServiceList items={services.slice(0, 3)} choose={choose} />
        <div className="actions">
          <a href="/services">Все услуги</a>
        </div>
      </section>
      <Packages choose={choose} />
      <About preview />
      <div className="quick">
        <a href="/about">О студии</a>
        <a href="/services">Наши услуги</a>
        <a href="/contacts">Контакты</a>
      </div>

      <Brief services={options} choice={choice} setChoice={choose} />
    </>
  )
}
