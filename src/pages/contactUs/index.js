import React from 'react'
import Banner from '../../components/banner'
import ContactForm from './features/contactForm'

const ContactUs = () => {
    return (
        <div>
            <Banner tagLine={`Contact Us`} title={` Don't Hesitate To Contact Us`} pageName={`Contact Us`} />
            <ContactForm />
        </div>
    )
}

export default ContactUs
