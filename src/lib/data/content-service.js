import { contentRepository } from './content-repository'

export const contentService = {
  getServices() {
    return contentRepository.getServices()
  },
  getProducts() {
    return contentRepository.getProducts()
  },
  getPortfolio() {
    return contentRepository.getPortfolio()
  },
  getProcessSteps() {
    return contentRepository
      .getProcessSteps()
      .slice()
      .sort((a, b) => a.step - b.step)
  },
}
