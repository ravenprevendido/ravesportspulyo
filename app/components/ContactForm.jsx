"use client";
import { EmailJSResponseStatus, sendForm } from '@emailjs/browser';
import React, { useRef } from 'react';

const ContactForm = () => {
    const form = useRef()

    const sendEmail = (e) => {
        e.preventDefault();

        sendForm(
            'service_ihefj1o',
            'template_tky7ap5',
            form.current,
            'OTX03JFSc4Qad2G2Q'
        ).then(
            (result) => {
                console.log('SUCCESS', result.text)
            },
            (error) => {
                console.log('FAILED', error.text)
            }
        )

    }
    return(
        <form  ref={form} onSubmit={sendEmail} className='w-full max-w-xl mx-auto p-4 space-y-6 bg-[#0e1015]'>
            <div className='flex flex-col md:flex-row gap-4'> 
                <input type='text' name='first_name' placeholder='First name' className='flex-1 px-4 py-2 bg-[#1f2937] text-white rounded' required/>
                <input type='text'  name='last_name' placeholder='Last name' className='flex-1 px-4 py-2 bg-[#1f2937] text-white rounded' required/>
            </div>
            {/* service_p8grvkc */}     
            <input type='email' name='email' placeholder='Email' className='w-full px-4 py-2 bg-[#1f2937] text-white rounded' required/>
            <input type='text' name='phone' placeholder='Phone number' className='w-full px-4 py-2 bg-[#1f2937] text-white rounded' required/>

            <textarea name='message' placeholder='Message' className='w-full px-4 py-2 bg-[#1f2937] text-white rounded h-32 resize-none' required/>
            
            <button type='submit' className='ml-auto px-6 py-2 bg-indigo-500 text-white rounded hover:bg-indigo-600' required>
                Send message
            </button>
        </form> 
    )
}

export default ContactForm; 












