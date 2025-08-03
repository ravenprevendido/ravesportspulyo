
import React from "react"
import ContactItem from "./ContactItem"
import { FolderArchive, MapPin, PhoneCallIcon } from "lucide-react"

const ContactInfo = () => {
  return (
    <div className="flex-1 p-8 bg-gradient-to-b from-[#0e1015] to-[#111827]">
            <h2 className="text-3xl font-bold text-white mb-4">ContactInfo</h2>
        <p className="text-gray-400 mb-6">Here's my contact info you can reach me through this form</p>

    <div className="space-y-6">
        <ContactItem
            icon={MapPin}
            text1="202 Philippines"
            text2="Philippines Metro Politant, Manila"
        />
        <ContactItem icon={PhoneCallIcon} text1="+63 09485704576"/>
        <ContactItem icon={FolderArchive} text1="prevendidoraven5@gmail.com"/>
    </div>   
</div>  
  )
}

export default ContactInfo