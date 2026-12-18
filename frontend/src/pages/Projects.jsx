import { projects } from '../catalog.js'

export default function Projects() {
  return projects.map((item) => (
    <section className="split case" id={item.image} key={item.image}>
      <img src={item.photo} alt={item.alt} />
      <div>
        <img className="mark" src={item.logo} alt="" />
        <small>{item.type} · В разработке</small>
        <h2>{item.name}</h2>
        <p>{item.text}</p>
        <a className="outline" href="/request">
          Обсудить похожий проект
        </a>
      </div>
    </section>
  ))
}
