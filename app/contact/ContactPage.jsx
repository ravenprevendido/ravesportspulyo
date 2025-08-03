
import React from 'react'
import ContactInfo from '../components/ContactInfo'
import ContactForm from '../components/ContactForm'

const ContactPage = () => {
  return (
    <section className='min-h-screen flex flex-col md:flex-row bg-[#0e1015] text-white' id='contact'>
        <ContactInfo/>
        <ContactForm/>
    </section>
  )
}


export default ContactPage