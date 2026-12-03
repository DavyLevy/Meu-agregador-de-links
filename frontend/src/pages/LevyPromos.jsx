import React, { useEffect } from 'react';
import './levy-promos.css';

const groupUrl = 'https://chat.whatsapp.com/FWE4ueKk5PI3DUyZljCUqp?s=cl&p=i&iam=2';
export default function LevyPromos() {
  useEffect(() => {
    const previous = document.title;
    document.title = 'LEVY PROMOS | Ofertas e cupons no WhatsApp';
    return () => { document.title = previous; };
  }, []);
  return <div className="lp-campaign"><main className="lp-content">
    <header className="lp-brand"><div className="lp-monogram" aria-hidden="true">DL</div><div><strong>LEVY<span> PROMOS</span></strong><p>ACHADOS DO DAVY LEVY</p></div></header>
    <section className="lp-hero">
      <p className="lp-badge"><i aria-hidden="true" /> SEU PRÓXIMO ACHADO ESTÁ AQUI</p>
      <h1>Pare de pagar caro.<br /><span>Comece a aproveitar.</span></h1>
      <div className="lp-photo-space" role="img" aria-label="Foto de Davy Levy com produtos em breve"><svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="8" cy="8" r="1.5"/><path d="m3 17 5-5 4 4 4-6 5 7"/></svg><span>Foto em breve</span></div>
      <a className="lp-join" href={groupUrl}><svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M21 11.5a9 9 0 0 1-13.4 7.8L3 21l1.7-4.6A9 9 0 1 1 21 11.5Z"/><path d="M8 7c-2 3 3 8 6 8l2-2-3-1-1 1-2-2 1-1-1-3Z"/></svg>Entrar no grupo VIP grátis<span aria-hidden="true">→</span></a>
      <p className="lp-reassurance">100% gratuito · Entre pelo WhatsApp · Saia quando quiser</p>
    </section>
    <section className="lp-categories" aria-labelledby="lp-categories-title"><p className="lp-eyebrow">ACHADOS PARA TODOS OS DIAS</p><h2 id="lp-categories-title">Ofertas para você e para sua casa</h2><p>Perfumes masculinos e femininos, tênis, roupas, eletrônicos, eletrodomésticos e utilidades para casa. Tudo reunido no LEVY PROMOS para você encontrar oportunidades de comprar mais barato.</p><div className="lp-category-grid">
      <div><span aria-hidden="true">🌸</span><strong>Perfumes e cuidados pessoais</strong></div>
      <div><span aria-hidden="true">👟</span><strong>Tênis e roupas</strong></div>
      <div><span aria-hidden="true">📱</span><strong>Celulares e eletrônicos</strong></div>
      <div><span aria-hidden="true">🧺</span><strong>Eletrodomésticos</strong></div>
      <div><span aria-hidden="true">🏠</span><strong>Casa e cozinha</strong></div>
    </div></section>
    <section className="lp-benefits" aria-labelledby="lp-benefits-title"><p className="lp-eyebrow">MENOS PROCURA. MAIS ACHADOS.</p><h2 id="lp-benefits-title">O que você encontra no grupo</h2>
      <div className="lp-benefit"><span aria-hidden="true">🏷️</span><div><h3>Ofertas para sua rotina</h3><p>Produtos de diferentes categorias para a casa, os cuidados pessoais e o dia a dia.</p></div></div>
      <div className="lp-benefit"><span aria-hidden="true">🎟️</span><div><h3>Cupons para aproveitar</h3><p>Acompanhe cupons e oportunidades de desconto, conforme as condições de cada loja.</p></div></div>
      <div className="lp-benefit"><span aria-hidden="true">📲</span><div><h3>Tudo direto no WhatsApp</h3><p>Receba os achados com links para conferir os detalhes e comprar na loja parceira.</p></div></div>
    </section>
    <section className="lp-note"><h2>Você escolhe. Você decide.</h2><p>Entre, acompanhe as ofertas e aproveite quando fizer sentido para você. Participar do grupo não exige nenhuma compra.</p></section>
    <section className="lp-final-cta"><h2>Seu próximo achado pode estar no grupo.</h2><a className="lp-join" href={groupUrl}>Quero entrar no grupo VIP <span aria-hidden="true">→</span></a><p className="lp-reassurance">É grátis. Entre e acompanhe as ofertas.</p></section>
    <footer><strong>LEVY PROMOS</strong><p>Uma seleção de achados por Davy Levy.</p><small>Ofertas, preços e estoques podem mudar. Confira as condições no anúncio da loja. Podemos receber comissão por compras realizadas pelos links compartilhados.</small></footer>
  </main></div>;
}
