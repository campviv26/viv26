"use client";
import Image from "next/image";
import { useState } from "react";
import Link from "next/link";

import Logo from '../../public/logo_life.png'
import Pulseira from '../../public/product/pulseira1.webp'

import { IoMenuOutline } from "react-icons/io5";
import { FiUser } from "react-icons/fi";
import { HiOutlineShoppingBag } from "react-icons/hi";
import { CiSearch } from "react-icons/ci";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";
import { IoIosAdd, IoIosRemove } from "react-icons/io";
import { PiSparkleFill } from "react-icons/pi";
import Footer from "@/components/Footer";

export default function Home() {

  const [showSize, setShowSize] = useState(true)
  const [showBenefits, setShowBenefits] = useState(true)
  const [showComposition, setShowComposition] = useState(true)

  const [selectedSize, setSelectedSize] = useState(17)
  const sizes = [17, 18, 19, 20, 21, 22, 23, 24]

  return (
    <div className="flex items-center justify-center">
      <div className="max-w-[425px]">
        <div className="w-full flex items-center justify-between pt-2 pb-2">
          <IoMenuOutline className="size-6 flex-1"/>
          <div className="w-25 h-9 flex-5 flex items-center justify-center">
            <Image src={ Logo }
            alt="Logo Life Vivara"
            className="w-25 h-9"
            />
          </div>
          <FiUser className="size-5 flex-1" />
          <HiOutlineShoppingBag className="size-5 flex-1" />
        </div>
        <div className="w-full relative flex items-center">
          <div className="w-[70%] flex items-center">
            <input type="search" name="" id=""
            className="bg-gray-200 w-full h-10 pl-5 text-[12px] text-gray-400"
            placeholder="Buscar por nome ou código"/>
            <CiSearch className="size-5 absolute right-[31%] text-gray-500"/>
          </div>
      
          <div className="bg-(--laranja-vivara) w-[30%] h-10 flex items-center justify-center">
            <h1 className="text-[20px] font-[--font-vivara]">VIVARA</h1>
          </div>
        </div>
        <ul className="flex flex-wrap gap-x-2 items-center w-80 text-[12px] mt-2 mb-2 ml-3 text-gray-500">
          <li>Life</li>
          <li>/</li>
          <li>Joias</li>
          <li>/</li>
          <li>Pulseiras</li>
          <li>/</li>
          <li>Life Vivara</li>
          <li className="text-(--laranja-vivara)">/</li>
          <li className="text-(--laranja-vivara)">Pulseira Life Infinito</li>
        </ul>
        <div>
          <Image src={ Pulseira }
          className="w-full"
          alt="Pulseira Life Vivara"
          />
        </div>
        <div className="flex items-center justify-between m-5">
          <p className="text-sm underline ">Coleção Pulseiras</p>
          <p className="bg-(--rosa-vivara) rounded-full p-2 w-[25%] flex items-center justify-center font-[--font-vivara] text-[14px] font-bold ">80% OFF</p>
        </div>
        <div className="w-full ">
          <h2 className="m-5 font-bold tracking-widest">PULSEIRA LIFE INFINITO EM PRATA 925</h2>
        </div>
        <div className="w-full pl-5">
          <p className="text-[12px] text-gray-500 line-through">R$550,00</p>
          <h2 className="font-bold text-[22px]">R$ 110,00</h2>
          <p className="text-[14px] text-gray-500">3x sem juros de R$36,50</p>
        </div>
        <div className="m-5 border border-gray-300 w-[50%] flex items-center justify-center">
          <p className="text-[12px] text-gray-500 p-1">Ganhe <strong>R$ 10,90</strong> em <strong>GIFTBACK</strong></p>
        </div>
        <div onClick={() => {
          if (showSize){
            setShowSize(false)
          } else {
            setShowSize(true)
          }
        }}
        className="w-full flex items-center justify-between pl-5 pr-5 active:text-gray-700 duration-200">
          <p className="font-[--font-vivara] text-[16px] tracking-widest flex-1">TAMANHO</p>
          <p className="text-[18px] flex-none mr-5">{selectedSize}</p>
          {/* {showSize ? (<MdOutlineKeyboardArrowUp className="flex-none"/>
          ) : (< MdOutlineKeyboardArrowDown />)} */}
          <MdOutlineKeyboardArrowDown className={`${showSize ? 'rotate-180' : 'rotate-0'} duration-500`}/>
        </div>
          <div>
            {/* <ul className="w-full flex items-center gap-4 flex-wrap m-5"> */}
            <ul className={`
                w-full flex items-center gap-4 flex-wrap m-5 transition-all duration-500 overflow-hidden
                ${showSize ? "translate-y-0 max-h-96 opacity-100" : "-translate-y-3 max-h-0 opacity-0 pointer-events-none"}
              `}>
              {sizes.map((size) => (
                <li key={size}
                onClick={() => setSelectedSize(size)}
                className={`border border-gray-400 text-[12px] size-12 flex items-center justify-center
                  ${selectedSize === size ? "bg-black text-white" : "bg-white" }
                `}
                >
                  {size}
                </li>
              ))}
            </ul>
          </div>
          <div className="w-full flex items-center justify-center p-5">
            <Link className="bg-black text-white text-[14px] w-full h-10 active:bg-white active:text-black duration-300 active:scale-95"
            href={'/email'}>
              <button className="bg-black text-white text-[14px] w-full h-10 active:bg-white active:text-black duration-300 active:scale-95">FINALIZAR COMPRA</button>
            </Link>
          </div>
      
          <div onClick={ () => {
            if (showBenefits) {
              setShowBenefits(false)
            } else {
              setShowBenefits(true)
            }
          } }
          className="w-full flex items-center justify-between mt-5 pl-5 pr-5 active:text-gray-700 duration-200 cursor-pointer"
          >
            <p className="font-[--font-vivara] text-[16px] tracking-widest flex-1"> BENEFÍCIOS VIVARA</p>
            {showBenefits ? <IoIosRemove className="text-black size-8" /> : <IoIosAdd className="text-black size-8"/>}
          </div>
          <div className={` duration-500 text-gray-600
            ${showBenefits ? "translate-y-0 max-h-96 opacity-100" : "-translate-y-3 max-h-0 opacity-0 pointer-events-none" }
            `}>
            <ul className="p-5 text-[12px]">
              <li className="text-(--laranja-vivara) underline">Consulte nossas garantias</li>
              <li>Troca gratuita em até 30 dias após o recebimento</li>
            </ul>
          </div>
          <div className="border-b border-gray-500"></div>
          <div onClick={ () => {
            if (showComposition) {
              setShowComposition(false)
            } else {
              setShowComposition(true)
            }
          } }
          className="w-full flex items-center justify-between mt-5 pl-5 pr-5 active:text-gray-700 duration-200 cursor-pointer"
          >
            <p className="font-[--font-vivara] text-[16px] tracking-widest flex-1"> COMPOSIÇÃO</p>
            {showComposition ? <IoIosRemove className="text-black size-8" /> : <IoIosAdd className="text-black size-8"/>}
          </div>
          <div className={` duration-500 text-gray-600
            ${showComposition ? "translate-y-0 max-h-96 opacity-100" : "-translate-y-3 max-h-0 opacity-0 pointer-events-none" }
            `}>
            <ul className="p-5 text-[12px]">
              <li>Cód: PL00000995</li>
              <li>Coleção: Pulseiras</li>
              <li>Material: Prata</li>
              <li>Pedras: Sem pedra</li>
              <li>Sugestão: Para ela</li>
              <li>Observação: Todas as medidas são aproximadas e podem variar de acordo com a produção.</li>
            </ul>
          </div>
          <div className="border-b border-gray-500"></div>
          <div className="w-full flex items-center mt-5 pl-5 pr-5 active:text-gray-700 duration-200"
          >
            <p className="font-[--font-vivara] text-[20px] tracking-widest"> Descrição</p>
            <PiSparkleFill className="m-2 text-gray-500"/>
          </div>
          <div className="w-full p-5 text-gray-600 *:mt-2">
            <p><strong>Pulseira Life By Vivara Em Prata 925 Infinito</strong> é uma joia delicada, com um design minimalista que confere toda a atenção ao <strong>símbolo do infinito</strong>, representando laços eternos e momentos inesquecíveis. Seus detalhes se harmonizam entre a prata polida e o símbolo central, tornando esta pulseira ideal para quem busca simbolismo em um único acessório.</p>
            <p><strong>Feita em Prata 925</strong>, a pulseira combina beleza e resistência. Esse metal, conta com <strong>92,5% de prata pura e 7,5% de ligas especiais</strong>, garantindo durabilidade e brilho incomparável, além de ser confortável para o uso diário. Seu fecho seguro e o acabamento impecável ressaltam o cuidado com cada detalhe, resultando em uma joia exclusiva.</p>
          </div>
          {/* footer */}
          <Footer />
      </div>
    </div>
  );
}
