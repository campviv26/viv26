"use client";

import Footer from '@/components/Footer'
import React, { use, useEffect } from 'react'
import { useRouter } from 'next/navigation';

import { GiPadlock } from "react-icons/gi";
import { useState } from 'react';
import { formatCep, formatCpf, formatPhone, formatRg } from '@/utils/format';
import { getCepData } from '@/utils/getCepData';


const Dados = () => {
  
  const router = useRouter()

  useEffect( () => {
    const savedMail = localStorage.getItem('email')
    setEmail(savedMail || '')
  }, [])

  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [name, setName] = useState('')
  const [rg, setRg] = useState('')
  const [cpf, setCpf] = useState('')

  const [cep, setCep] = useState('')
  const [rua, setRua] = useState('')
  const [numero, setNumero] = useState('')
  const [bairro, setBairro] = useState('')
  const [cidade, setCidade] = useState('')
  const [estado, setEstado] = useState('')


  // Show delivery section
  const [showDelivery, setShowDelivery] = useState(false)

  const showDeliverySection = () => {
    // console.log(phone.length) 15
    // console.log(rg.length) 13
    // console.log(cpf.length) 14

    if (phone.length != '' && name.length != '' && rg.length != '' && cpf.length !='') {
      setShowDelivery(true)
    } else {
      setShowDelivery(false)
    }
  }

  // CEP
  async function handleCepChange(e) {
    const formatted = formatCep(e.target.value)
    setCep(formatted)

    const onlyNumbers = formatted.replace(/\D/g, "")

    // Quando completar 8 dígitos, busca o CEP
    if (onlyNumbers.length === 8) {
      const data = await getCepData(onlyNumbers)

      if (data) {
        setRua(data.logradouro)
        setBairro(data.bairro)
        setCidade(data.localidade)
        setEstado(data.uf)
      }
    }
  }

  //submit
  const handleSubmit = (e) => {
    e.preventDefault()

    localStorage.setItem('rua', rua)
    localStorage.setItem('numero', numero)
    localStorage.setItem('cep', cep)
    localStorage.setItem('cidade', cidade)
    localStorage.setItem('estado', estado)

    router.push('/entrega')
  }

  return (
    <div className='flex items-center justify-center'>
      <div className='max-w-[425px]'>
        <div>
                <h1 className="font-[--font-vivara] font-bold text-[32px] m-5">VIVARA</h1>
        </div>
        <div className='w-full mt-5 pl-5 pr-5 flex items-center *:text-[12px] *:font-bold *:mb-2'>
            <p className='flex-1 text-center'>DADOS</p>
            <p className='flex-1 text-center text-gray-400'>ENTREGA</p>
            <p className='flex-1 text-center text-gray-400'>PAGAMENTO</p>
        </div>
        <div className='w-full pl-5 pr-5 flex items-end'>
            <div className='w-1/3 h-1 bg-black'></div>
            <div className='w-1/3 h-0.5 bg-gray-300'></div>
            <div className='w-1/3 h-0.5 bg-gray-300'></div>
        </div>
        {/* dados */}
        <form
        onSubmit={(e) => handleSubmit(e)}
        onChange={() => showDeliverySection()}
        className='m-5'>
          <p className='font-bold'>Dados pessoais</p>
          <input type="email" name="" id="" required
          onChange={(e) => setEmail(e.target.value)}
          value={email}
          className='bg-gray-200 w-full h-10 pl-5 placeholder:text-gray-600 rounded focus:bg-white'
          placeholder='E-mail'
          />
          <input type="text" name="" id="" required
          value={phone}
          onChange={(e) => {
            setPhone(formatPhone(e.target.value))
          }}
          className='bg-gray-200 w-full h-10 pl-5 mt-2 placeholder:text-gray-600 rounded focus:bg-white'
          placeholder='Celular'
          />
          <input type="text" name="" id="" required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className='bg-gray-200 w-full h-10 pl-5 mt-2 placeholder:text-gray-600 rounded focus:bg-white'
          placeholder='Nome completo'
          />
          <div className='flex items-center justify-between'>
            <input type="text" name="" id="" required
            value={rg}
            onChange={(e) => {
              setRg(formatRg(e.target.value))
            }}
            className='bg-gray-200 w-[48%] h-10 pl-5 mt-2 placeholder:text-gray-600 rounded focus:bg-white'
            placeholder='RG'
            />
            <input type="text" name="" id="" required
            value={cpf}
            onChange={(e) => {
              setCpf(formatCpf(e.target.value))
            }}
            className='bg-gray-200 w-[48%] h-10 pl-5 mt-2 placeholder:text-gray-600 rounded focus:bg-white'
          placeholder='CPF'
            />
          </div>
          {/* div entrega */}
          <div className={`mt-5 transition-all duration-900
            ${showDelivery ? 'max-h-94 opacity-100' : 'max-h-0 opacity-0' }
            `}>
            <p className='font-bold'>Local de entrega</p>
            <input type="text" name="" id=""
            value={cep}
            onChange={ (e) => handleCepChange(e) }
            className='bg-gray-200 w-full h-10 pl-5 mt-2 placeholder:text-gray-600 rounded focus:bg-white'
            placeholder='CEP'
            />
            <input type="text" name="" id=""
            value={rua}
            onChange={ (e) => setRua(e.target.value)}
            className='bg-gray-200 w-full h-10 pl-5 mt-2 placeholder:text-gray-600 rounded focus:bg-white'
            placeholder='Endereço'
            />
            <div className='flex items-center justify-between'>
              <input type="text" name="" id="" required
              value={numero}
              onChange={ (e) => setNumero(e.target.value) }
              className='bg-gray-200 w-[48%] h-10 pl-5 mt-2 placeholder:text-gray-600 rounded focus:bg-white'
              placeholder='Número'
              />
              <input type="text" name="" id="" required
              className='bg-gray-200 w-[48%] h-10 pl-5 mt-2 placeholder:text-gray-600 rounded focus:bg-white'
            placeholder='Complemento'
              />
          </div>
          <div className='flex items-center justify-between'>
            <input type="text" name="" id="" required
            value={bairro}
            onChange={ (e) => setBairro(e.target.value) }
            className='bg-gray-200 w-[48%] h-10 pl-5 mt-2 placeholder:text-gray-600 rounded focus:bg-white'
            placeholder='Bairro'
            />
            <input type="text" name="" id="" required
            value={cidade}
            onChange={ (e) => setCidade(e.target.value) }
            className='bg-gray-200 w-[48%] h-10 pl-5 mt-2 placeholder:text-gray-600 rounded focus:bg-white'
            placeholder='Cidade'
            />
          </div>
          <input type="text" name="" id=""
          value={estado}
          onChange={ (e) => setEstado(e.target.value) }
            className='bg-gray-200 w-full h-10 pl-5 mt-2 placeholder:text-gray-600 rounded focus:bg-white'
            placeholder='Estado'
          />
          <div className='mt-3 flex items-center'>
            <input type="checkbox" name="" id=""
              className='mr-2 size-4 accent-(--laranja-vivara) bg-white'
            />
            <label htmlFor=""
            className='text-[14px]'
            >Declaro ter mais de 12 anos.</label>
          </div>
          <div className='mt-3 flex items-center'>
            <input type="checkbox" name="" id=""
              className='mr-2 size-4 accent-(--laranja-vivara) bg-white'
            />
            <label htmlFor=""
            className='text-[14px]'
            >Quero receber e-mails com promoções.</label>
          </div>
          </div>
          {/* submit */}
          <div className='mt-5 mb-5'>
              <button
              className={`
                flex items-center justify-center rounded w-full h-10 active:scale-95 duration-200
                ${showDelivery ? 'bg-(--laranja-vivara)' : 'disabled bg-gray-300 border border-gray-500 text-gray-500'}
                `}
              ><GiPadlock className='mr-2'/>Continuar</button>
          </div>
        </form>
        <div className={`
          w-full  bottom-0 transition-all duration-500
          ${showDelivery ? 'relative' : 'absolute'}
          `}>
            <Footer />
        </div>
      </div>
    </div>
  )
}

export default Dados