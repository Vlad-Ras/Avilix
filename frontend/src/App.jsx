import MainLayout from './layouts/MainLayout'
import Home from './pages/Home'
import About from './pages/About'
import Contacts from './pages/Contacts'
import Projects from './pages/Projects'
import Services from './pages/Services'
import Packages from './pages/Packages'
import Request from './pages/Request'

const pages = {
  '/': Home,
  '/about': About,
  '/projects': Projects,
  '/services': Services,
  '/packages': Packages,
  '/request': Request,
  '/contacts': Contacts,
}

export default function App() {
  const Page = pages[location.pathname]
  return (
    <MainLayout>{Page ? <Page /> : <h1>Страница не найдена</h1>}</MainLayout>
  )
}
