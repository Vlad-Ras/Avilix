import studio from '../assets/studio.jpg'

export default function About({ preview }) {
  return (
    <section className="split" id="about">
      <div>
        {preview && <h2>О студии</h2>}
        <img src={studio} alt="Команда за обсуждением макетов" loading="lazy" />
      </div>
      <div>
        <h3>Как мы работаем</h3>
        <p>
          В AVILIX мы делаем сайты и программы для малого бизнеса. Сначала
          разбираем, как сотрудники принимают и обрабатывают заказы.
        </p>
        <p>
          До начала разработки договариваемся, какие задачи решит первая версия,
          сколько она будет стоить и как заказчик проверит результат.
        </p>
      </div>
    </section>
  )
}
