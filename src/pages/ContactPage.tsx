import { ContactSection } from '../components/ContactSection'

export function ContactPage() {
  return (
    <>
      <section className="subpage-hero">
        <div className="container">
          <span className="eyebrow-pill">Contact</span>
          <h1>Contact Us</h1>
          <p>
            Connect with our Dhaka head office or regional veterinary support team for product
            information and farm consultation.
          </p>
        </div>
      </section>

      <ContactSection />
    </>
  )
}
