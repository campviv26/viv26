"use client";

import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react'

import { FaCheckCircle } from "react-icons/fa";
import { GiPadlock } from "react-icons/gi";
import { IoArrowBackCircleOutline } from "react-icons/io5";

const Entrega = () => {

    const router = useRouter()

    const [cep, setCep] = useState('')
    const [numero, setNumero] = useState('')
    const [rua, setRua] = useState('')
    const [cidade, setCidade] = useState('')
    const [estado, setEstado] = useState('')

    useEffect( ()=> {
        setCep(localStorage.getItem("cep") || "")
        setNumero(localStorage.getItem("numero") || "")
        setRua(localStorage.getItem("rua") || "")
        setCidade(localStorage.getItem("cidade") || "")
        setEstado(localStorage.getItem("estado") || "")
    }, [])

  return (
    <div className='flex items-center justify-center'>
        <div className='max-w-[425px]'>
            <div>
                <h1 className="font-[--font-vivara] font-bold text-[32px] m-5">VIVARA</h1>
            </div>
            <div className='w-full mt-5 pl-5 pr-5 flex items-center *:text-[12px] *:font-bold *:mb-2'>
                <p className='flex-1 text-center text-gray-400'>DADOS</p>
                <p className='flex-1 text-center'>ENTREGA</p>
                <p className='flex-1 text-center text-gray-400'>PAGAMENTO</p>
            </div>
            <div className='w-full pl-5 pr-5 flex items-end'>
                <div className='w-1/3 h-0.5 bg-gray-300'></div>
                <div className='w-1/3 h-1 bg-black'></div>
                <div className='w-1/3 h-0.5 bg-gray-300'></div>
            </div>
            {/* entrega */}
            <div className='m-5'>
                <p className='font-bold'>Selecione a entrega / retirada</p>
                <p className='text-[12px]'>O prazo começa a contar a partir da confirmação do pagamento.</p>
            </div>
            <div className='m-5 border p-5 rounded-2xl *:text-[14px]'>
                <div className='flex items-center'>
                    <FaCheckCircle className='flex-none'/>
                    <div className='flex-1 pl-2'>
                        <p>Normal</p>
                        <p>(até 15 dias úteis)</p>
                    </div>
                    <p className='font-bold flex-none'>Grátis</p>
                </div>
                <p className='mt-3 font-bold'>Local de entrega:</p>
                <p>{rua}, {numero} - {cep} {cidade}, {estado}</p>
            </div>
            <div className='m-5 flex items-center justify-between'>
                <button
                onClick={() => router.back()}
                className='flex items-center w-[20%'>
                    <IoArrowBackCircleOutline className='size-6 mr-2'/>
                    <p
                    className='text-[14px] font-bold'
                    >Voltar</p>
                </button>
                <button
                onClick={() => router.push('/pagamento')}
                className='flex items-center justify-center bg-(--laranja-vivara) rounded w-[75%] h-10 active:scale-95 duration-200'
                ><GiPadlock className='mr-2'/>Continuar</button>
            </div>
        </div>
    </div>
  )
}

export default Entrega