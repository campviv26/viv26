"use client";

import React, { use, useState } from 'react'

import { FaCheckCircle } from "react-icons/fa";
import { IoCardOutline } from "react-icons/io5";
import { GiPadlock } from "react-icons/gi";
import { IoArrowBackCircleOutline } from "react-icons/io5";
import { FaGoogle } from "react-icons/fa";

import { useRouter } from 'next/navigation';
import Footer from '@/components/Footer';

import { MdOutlinePix } from "react-icons/md";
import { formatCard, formatCvv, formatValidade } from '@/utils/format';

const Pagamento = () => {

  const router = useRouter()

  const [card, setCard] = useState('')
  const [validade, setValidade] = useState('')
  const [cvv, setCvv] = useState('')
  const [name, setName] = useState('')

  const [metodo, setMetodo] = useState('pix')

  async function criarPagamento() {
      console.log('Botão clicado');

      const res = await fetch('/api/pix/create', {
          method: 'POST',
          headers: {
              'Content-Type': 'application/json'
          },
          body: JSON.stringify({
              external_id: 'pedido_' + Date.now()
          })
      });

      const data = await res.json();

      console.log('Resposta do backend:', data);

      if (data?.data?.qr_image_url) {
          abrirPopupPix({
              qr: data.data.qr_image_url,
              valor: 'R$ 110,00',
              copiaCola: data.data.qr_code || 'Chave Pix não disponível'
          });
      }

      function abrirPopupPix({ qr, valor, copiaCola }) {
      // Overlay
      const overlay = document.createElement('div');
      overlay.style.position = 'fixed';
      overlay.style.top = 0;
      overlay.style.left = 0;
      overlay.style.width = '100vw';
      overlay.style.height = '100vh';
      overlay.style.background = 'rgba(0,0,0,0.7)';
      overlay.style.display = 'flex';
      overlay.style.alignItems = 'center';
      overlay.style.justifyContent = 'center';
      overlay.style.zIndex = 9999;

      // Modal
      const modal = document.createElement('div');
      modal.style.background = '#fff';
      modal.style.borderRadius = '16px';
      modal.style.width = '360px';
      modal.style.fontFamily = 'Arial, sans-serif';
      modal.style.overflow = 'hidden';

      modal.innerHTML = `
          <!-- Header -->
          <div style="
              background:#FFA687;
              color:black;
              padding:14px;
              display:flex;
              align-items:center;
              justify-content:space-between;
          ">
              <div style="display:flex; align-items:center; gap:8px;">
                  <div style="
                      background:white;
                      color:black;
                      width:32px;
                      height:32px;
                      border-radius:50%;
                      display:flex;
                      align-items:center;
                      justify-content:center;
                      font-weight:bold;
                  ">PIX</div>
                  <div>
                      <div style="font-size:14px;">Pagamento PIX</div>
                      <div style="font-size:12px; opacity:0.8;">${valor}</div>
                  </div>
              </div>
              <button id="fecharPix" style="
                  background:none;
                  border:none;
                  color:white;
                  font-size:18px;
                  cursor:pointer;
              ">✕</button>
          </div>

          <!-- Body -->
          <div style="padding:16px;">
              <!-- QR -->
              <div style="
                  background:#f9fafb;
                  border-radius:12px;
                  padding:16px;
                  display:flex;
                  justify-content:center;
              ">
                  <img src="${qr}" style="width:220px;" />
              </div>

              <!-- Como pagar -->
              <div style="
                  background:#f3f4f6;
                  border-radius:12px;
                  padding:12px;
                  margin-top:12px;
                  font-size:13px;
                  color:#374151;
              ">
                  <strong>Como pagar:</strong><br>
                  1. Abra o app do seu banco<br>
                  2. Escolha pagar via PIX<br>
                  3. Escaneie o QR Code ou copie o código
              </div>

              <!-- Copia e cola -->
              <div style="margin-top:14px;">
                  <div style="
                      font-size:11px;
                      font-weight:bold;
                      color:#6b7280;
                      margin-bottom:6px;
                  ">PIX COPIA E COLA</div>

                  <div style="
                      display:flex;
                      gap:6px;
                  ">
                      <div id="pixCode" style="
                          flex:1;
                          background:#f3f4f6;
                          padding:8px;
                          border-radius:8px;
                          font-size:11px;
                          word-break:break-all;
                      ">${copiaCola}</div>

                      <button id="copiarPix" style="
                          background:#FFA687;
                          border:none;
                          border-radius:8px;
                          padding:0 12px;
                          cursor:pointer;
                          color:white;
                          font-size:16px;
                      ">📋</button>
                  </div>
              </div>

              <!-- Status -->
              <div style="
                  margin-top:14px;
                  display:flex;
                  align-items:center;
                  gap:6px;
                  font-size:13px;
                  color:#059669;
              ">
                  <span style="
                      width:8px;
                      height:8px;
                      background:#10b981;
                      border-radius:50%;
                      display:inline-block;
                  "></span>
                  Aguardando pagamento...
              </div>
          </div>
      `;

      overlay.appendChild(modal);
      document.body.appendChild(overlay);

      // Copiar Pix
      document.getElementById('copiarPix').onclick = async () => {
          await navigator.clipboard.writeText(copiaCola);
          document.getElementById('copiarPix').innerText = '✔';
      };

      // Fechar
      document.getElementById('fecharPix').onclick = () => {
          document.body.removeChild(overlay);
      };
  }
}

  const handlePagar = () => {
    if (metodo === 'pix') {
      criarPagamento()
      return
    }
  }


  return (
    <div className='flex items-center justify-center'>
      <div className='max-w-[425px]'>
          <div>
              <h1 className="font-[--font-vivara] font-bold text-[32px] m-5">VIVARA</h1>
          </div>
          <div className='w-full mt-5 pl-5 pr-5 flex items-center *:text-[12px] *:font-bold *:mb-2'>
              <p className='flex-1 text-center text-gray-400'>DADOS</p>
              <p className='flex-1 text-center text-gray-400'>ENTREGA</p>
              <p className='flex-1 text-center'>PAGAMENTO</p>
          </div>
          <div className='w-full pl-5 pr-5 flex items-end'>
              <div className='w-1/3 h-0.5 bg-gray-300'></div>
              <div className='w-1/3 h-0.5 bg-gray-300'></div>
              <div className='w-1/3 h-1 bg-black'></div>
          </div>
          <p className='font-bold m-5'>Forma de pagamento</p>

          {/* cartão de crédito */}
          <div 
          onClick={() => setMetodo('cartao')}
          className={`
            m-5 cursor-pointer transition
            ${metodo === 'cartao'
              ? 'border border-black rounded-xl '
              : 'border-gray-400'
            }
          `}>

            <div className='flex items-center p-5'>
              {metodo === 'cartao'
              ? <FaCheckCircle className='flex-none size-5 text-(--laranja-vivara)'/>
              : <div className='border rounded-full size-4 text-gray-700'></div>
              }
              <p className='flex-1 pl-2'>Cartão de crédito</p>
              <IoCardOutline className='size-6 text-gray-700'/>
            </div>
            <form className='m-5 -mt-3'>
              <input type="text" name="" id="" required
              value={card}
              onChange={(e) => setCard(formatCard(e.target.value))}
              className='bg-gray-100 w-full h-10 pl-5 mt-2 placeholder:text-gray-600 rounded focus:bg-white'
              placeholder='Número do cartão'/>
              <div className='flex items-center justify-between'>
                <input type="text" name="" id="" required
                value={validade}
                onChange={(e) => setValidade(formatValidade(e.target.value))}
                className='bg-gray-100 w-[48%] h-10 pl-5 mt-2 placeholder:text-gray-600 rounded focus:bg-white'
                placeholder='Data de validade'
                />
                <input type="text" name="" id="" required
                value={cvv}
                onChange={(e) => setCvv(formatCvv(e.target.value))}
                className='bg-gray-100 w-[48%] h-10 pl-5 mt-2 placeholder:text-gray-600 rounded focus:bg-white'
                placeholder='CVV'
                />
              </div>
              <input type="text" name="" id="" required
              className='bg-gray-100 w-full h-10 pl-5 mt-2 placeholder:text-gray-600 rounded focus:bg-white'
              placeholder='Nome do titular no cartão'/>
            </form>
          </div>

          <div 
          onClick={() => setMetodo('pix')}
          className={`
              m-5 p-3 rounded-xl flex items-center
              ${metodo === 'pix'
                ? 'border border-black rounded-xl'
                : 'border border-gray-300'
              }
            `}>
              
            {metodo === 'pix'
              ? <FaCheckCircle className='flex-none size-5 text-(--laranja-vivara)'/>
              : <div className='border rounded-full size-4 text-gray-700'></div>
            }

            <p className='flex-1 ml-2 text-gray-700 text-[14px]'>Pix</p>
            <MdOutlinePix className='flex-none size-6 text-gray-700'/>
          </div>

          {metodo === 'pix' 
          ? <p className='text-[12px] w-full text-center'>O código PIX será gerado ao clicar em Pagar.</p> 
          : ''}

          <div className='m-5 p-3 border border-gray-300 rounded-xl flex items-center '>
            <div className='border rounded-full size-4 text-gray-400'
            ></div>
            <p className='flex-1 ml-2 text-gray-400 text-[14px]'>Pix parcelado (4x sem juros)</p>
            <MdOutlinePix className='flex-none size-6 text-gray-300'/>
          </div>
          
          <div className='m-5 p-3 border border-gray-300 rounded-xl flex items-center '>
            <div className='border rounded-full size-4 text-gray-400'
            ></div>
            <p className='flex-1 ml-2 text-gray-400 text-[14px]'>Pix parcelado (4x sem juros)</p>
            <FaGoogle className='flex-none size-6 text-gray-300'/>
      
          </div>
          <div className='ml-5 mt-3 flex items-center'>
            <input type="checkbox" name="" id=""
              className='mr-2 size-4 accent-(--laranja-vivara) bg-white'
            />
            <label htmlFor=""
            className='text-[14px]'
            >Salvar informações para as próximas compras.</label>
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
              onClick={()=> handlePagar()}
              className='flex items-center justify-center bg-(--laranja-vivara) rounded w-[75%] h-10 active:scale-95 duration-200'
              ><GiPadlock className='mr-2'/>Pagar</button>
          </div>
        <div className={`
        w-full  bottom-0 left-0
        `}>
          <Footer />
        </div>
      </div>
    </div>
  )
}

export default Pagamento