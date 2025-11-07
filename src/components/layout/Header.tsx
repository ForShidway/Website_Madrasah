//import react dan usestate (untuk membuat nilai(state) yang dapat dirubah pada komponen)
import React, {useState} from 'react';

//untuk mengimport ikon dari lucide-react
import {Home,User, FileText, UserPlus, Menu, X} from 'lucide-react'

//funsi utama pada komponen  header
export default function Header() { 
    //state atau nilai  untuk mengatur  menu pada headernya 
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className="bg-green-800 text-white shadow-md">
            
        </header>
    )

    

}