document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.querySelector('.hamburger')
  const navLinks = document.querySelector('.nav-links')
  if (hamburger) {
    hamburger.addEventListener('click', () => {
      if (!navLinks) return
      navLinks.classList.toggle('active')
    })
  }

  // Reveal on scroll
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible')
        observer.unobserve(e.target)
      }
    })
  }, { threshold: 0.16 })
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el))

  // Booking form
  const bookingForm = document.getElementById('booking-form')
  if (bookingForm) {
    bookingForm.addEventListener('submit', e => {
      e.preventDefault()
      const service = bookingForm.querySelector('[name="service"]').value
      const make = bookingForm.querySelector('[name="make"]').value
      const model = bookingForm.querySelector('[name="model"]').value
      const date = bookingForm.querySelector('[name="date"]').value
      const name = bookingForm.querySelector('[name="name"]').value
      const phone = bookingForm.querySelector('[name=\"phone\"]').value
      const notes = bookingForm.querySelector('[name=\"notes\"]').value

      const summary = [
        `Service: ${service}`,
        `Vehicle: ${make} ${model}`,
        `Preferred date: ${date}`,
        `Name: ${name}`,
        `Phone: ${phone}`,
        notes ? `Notes: ${notes}` : ''
      ].filter(Boolean).join('\\n')

      const whatsappNumber = '18685551234'
      const wa = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Booking request - Andre Auto Electrical\\n\\n' + summary)}`
      window.open(wa, '_blank')
    })
  }
})

