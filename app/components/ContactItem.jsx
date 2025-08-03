import React from 'react'

const ContactItem = ({icon: Icon, text1, text2}) => {
  return (
    <div className='flex items-start gap-4 text-sm text-gray 300'>
        <div className='flex flex-col items-center'>
            <Icon className='text-white text-xl' />
            <span className='w-px h-4 bg-gray-500 mt-1'></span>
        </div>
        <div className='text-sm text-gray-300'>
            <p>{text1}</p>
            {text2 && <p>{text2}</p>}
        </div>
    </div>
  )
}

export default ContactItem;