"use client";

import Footer from '@/components/Footer'
import React, { useState } from 'react'

import { useRouter } from 'next/navigation';


import { GiPadlock } from "react-icons/gi";

const Email = () => {

    const [email, setEmail] = useState('')
    const router = useRouter()


  return (
    <div className="flex items-center justify-center">
        <div className='max-w-[425px]'>
            <div>
                <h1 className="font-[--font-vivara] font-bold text-[32px] m-5">VIVARA</h1>
            </div>
            <div className='m-5 tracking-wide'>
                <h2 className='font-bold text-[18px]'>Olá, informe seu e-mail para finalizar a compra</h2>
            </div>
                <form className='m-5'
                onSubmit={(e) => {
                    e.preventDefault()
                    localStorage.setItem('email', email)
                    router.push('/dados')
                }}
                >
                    <input type="email" name="" id="" required
                    onChange={(e) => setEmail(e.target.value)}
                    value={email}
                    className='bg-gray-200 w-full h-10 pl-5 placeholder:text-gray-600 rounded '
                    placeholder='E-mail'
                    />
                    <div className='mt-5 mb-5'>
                        <button className='flex items-center justify-center bg-(--laranja-vivara) rounded w-full h-10 active:scale-95 duration-200'
        
                        ><GiPadlock className='mr-2'/>Continuar</button>
                    </div>
                </form>
            <div className='absolute bottom-0'>
                <Footer />
            </div>
        </div>
    </div>
  )
}

export default Email