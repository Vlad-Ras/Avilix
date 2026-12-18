import studio from '../assets/studio.jpg'

export default function About({ preview }) {
  return (
    <section className="split" id="about">
      <div>
        {preview && <h2>О студии</h2>}
        <img src={studio} alt="Команда за обсуждением макетов" loading="lazy" />
      </div>
      <div>
        <h3>Разработка с оплатой за проект</h3>
        <p>
          Avilix — небольшая студия. Мы помогаем запустить первый сайт, начать
          принимать заказы онлайн или заменить несколько таблиц одной системой
          учёта.
        </p>
        <p>
          До начала работы согласуем состав первой версии, стоимость и критерии
          приёмки. Нанимать разработчика в штат ради одной задачи не придётся.
        </p>
      </div>
    </section>
  )
}
