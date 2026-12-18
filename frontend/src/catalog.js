import data from './catalog.json'

export const { services, packs, consultation } = data
export const projects = data.projects.map((project) => ({
  ...project,
  photo: new URL(`./assets/${project.photo}.jpg`, import.meta.url).href,
  logo: new URL(`./assets/${project.image}.webp`, import.meta.url).href,
}))
export const options = [...services, ...packs].map((item) => item.name)

const requested = new URLSearchParams(location.search).get('service')
export const initialService = options.includes(requested)
  ? requested
  : consultation
