import { Hero } from '../components/home/Hero'
import { ServicesGrid } from '../components/home/ServicesGrid'
import { ProcessAndForm } from '../components/home/ProcessAndForm'
import { QuoteCta } from '../components/home/QuoteCta'
import { FaqPreview } from '../components/home/FaqPreview'

export function Home() {
  return (
    <>
      <Hero />
      <ServicesGrid />
      <ProcessAndForm />
      <QuoteCta />
      <FaqPreview />
    </>
  )
}
