import servicesData from '@/data/services.json'
import productsData from '@/data/products.json'
import portfolioData from '@/data/portfolio.json'
import processData from '@/data/process.json'

export const contentRepository = {
  getServices() {
    return servicesData
  },
  getProducts() {
    return productsData
  },
  getPortfolio() {
    return portfolioData
  },
  getProcessSteps() {
    return processData
  },
}
