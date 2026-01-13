import React from 'react'
import Image from 'next/image'

import SafeBrowsing from '../../public/common/safebrowsing.webp'

const Footer = () => {
  return (
    <>
    <footer className="max-w-[425px] flex flex-col bottom-0 left-0 bg-(--rosa-vivara) text-center items-center justify-center p-5">
          <h1 className="text-[22px] font-[--font-vivara]">VIVARA</h1>
          <p className="text-[10px]">Copyright © 2022, todos os direitos reservados.</p>
          <Image src={ SafeBrowsing }
          alt="Site seguro."
          className="m-3"
          />
          <p className="text-[10px] ">Tellerina Comércio de Presente e Artigos pra Decoração S. A.- CNPJ: 84.453.844/0021-21 Endereço: Rua Verbo Divino - Chácara Santo Antonio/SÃO PAULO CEP 04.719-901. Clique na opção de WhatsApp para ser atendido</p>
      </footer>
    </>
  )
}

export default Footer