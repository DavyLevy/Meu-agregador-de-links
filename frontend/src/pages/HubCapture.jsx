import React from 'react';
import { Link } from 'react-router-dom';
import './loja.css';

export default function HubCapture() {
  return <div className="page-shell"><main className="page-inner shop">
    <Link className="shop-back" to="/">Voltar ao início</Link>
    <img src="/hub-capture.webp" alt="Hub Capture" style={{ width: '100%', maxHeight: 280, objectFit: 'contain', borderRadius: 20, margin: '20px 0', background: '#080808' }} />
    <h1>Hub Capture – Ganhe em Dólares Gravando Sua Rotina</h1>
    <p>Já imaginou transformar suas atividades do dia a dia em uma oportunidade de renda extra?</p>
    <p>O Hub Capture é uma plataforma que permite participar de projetos remunerados gravando atividades cotidianas, contribuindo com dados para o desenvolvimento de inteligência artificial.</p>
    <section className="shop-panel"><h2>O que você pode gravar?</h2><ul>
      <li>🍽️ Lavando louça.</li><li>🧹 Limpando e organizando a casa.</li><li>🍳 Preparando alimentos.</li><li>💻 Realizando atividades de trabalho.</li><li>👕 Dobrando roupas.</li><li>🛠️ Executando tarefas cotidianas.</li>
    </ul></section>
    <section className="shop-panel"><h2>Como funciona?</h2><p>Utilize seu celular com um suporte de cabeça para gravar as atividades em primeira pessoa, deixando suas mãos livres. Envie as gravações seguindo as instruções dos projetos disponíveis.</p><p>💵 A remuneração é em dólares, conforme as tarefas disponíveis, os requisitos e a aprovação das gravações.</p></section>
    <p>Uma maneira diferente de aproveitar sua rotina para tentar gerar renda extra pela internet.</p>
    <section className="shop-panel shop-purchase"><h2>Conheça os projetos disponíveis</h2><a className="shop-cta" href="https://app.hub.xyz/r/RFP989XW" target="_blank" rel="sponsored noopener noreferrer">Acessar Hub Capture</a><small>Você será direcionado à plataforma pelo meu link de indicação. A participação e os ganhos dependem dos projetos e da aprovação das gravações.</small></section>
  </main></div>;
}
