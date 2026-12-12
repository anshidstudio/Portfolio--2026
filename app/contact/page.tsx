import type { Metadata } from 'next'
import Contact from '@/components/Contact'
import ContactForm from '@/components/ContactForm'

export const metadata: Metadata = { title: 'Contact' }

export default function ContactPage() {
  return (
    <>
      <ContactForm />
      <Contact />
    </>
  )
}