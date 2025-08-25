import Link from 'next/link'

export default function Contact() {
  return (
    <>
      <section>
        <h1>Get in Touch</h1>
        <p>Have questions about our beauty products or services? Want to schedule a consultation? We'd love to hear from you and help you discover your perfect beauty routine.</p>
      </section>

      <section>
        <h2>Send us a Message</h2>
        <p>We're here to help you with all your beauty needs. Send us a message and we'll get back to you within 24 hours.</p>
        <form onSubmit={(e)=>{e.preventDefault(); alert('Static clone form – wire to backend to send.')}}>
          <label>Full Name *</label><input required />
          <label>Email Address *</label><input type="email" required />
          <label>Phone Number</label><input />
          <label>Subject *</label><select required><option>Select a subject</option></select>
          <label>Message *</label><textarea rows="6" required />
          <div style={{marginTop:12}}><button className="btn primary">Send Message</button></div>
        </form>
      </section>

      <section>
        <h2>Contact Information</h2>
        <div className="grid">
          <div className="card"><h3>Email Us</h3><p>contact@glowbeauty.com</p><p className="small">We typically respond within 24 hours</p></div>
          <div className="card"><h3>Call Us</h3><p>+237 XXX XXX XXX</p><p className="small">Available during business hours</p></div>
          <div className="card"><h3>Business Hours</h3><p>Monday - Saturday: 9:00 AM - 6:00 PM<br/>Sunday: Closed</p></div>
          <div className="card"><h3>Visit Us</h3><p>123 Beauty Street<br/>Douala, Cameroon<br/>Free parking available</p></div>
        </div>
      </section>

      <section>
        <h2>Ready to Transform Your Beauty?</h2>
        <div className="row">
          <Link className="btn primary" href="/book-appointment">Book Consultation</Link>
          <Link className="btn" href="/services">View Services</Link>
        </div>
      </section>
    </>
  )
}