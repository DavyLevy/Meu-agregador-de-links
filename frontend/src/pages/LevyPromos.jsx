
import React, { useEffect, useState } from 'react';
import './levy-promos.css';

const groupUrl = 'https://chat.whatsapp.com/FWE4ueKk5PI3DUyZljCUqp?s=cl&p=i&iam=2';
const PIXEL_ID = '1705221454550364';

function getConsent() {
  try {
    return localStorage.getItem('levy-pixel-consent');
  } catch {
    return null;
  }
}

function initializePixel() {
  if (!window.fbq) {
    !function(f,b,e,v,n,t,s)
    {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};
    if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
    n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t,s)}(
      window, document, 'script',
      'https://connect.facebook.net/en_US/fbevents.js'
    );
  }

  if (!window.levyPixelInitialized) {
    window.fbq('init', PIXEL_ID);
    window.levyPixelInitialized = true;
  }

  window.fbq('consent', 'grant');
}

export default function LevyPromos() {
  const [consent, setConsent] = useState(getConsent);
  const [showPrivacy, setShowPrivacy] = useState(false);

  useEffect(() => {
    const previous = document.title;
    document.title = 'LEVY PROMOS | Ofertas e cupons no WhatsApp';
    return () => { document.title = previous; };
  }, []);

  useEffect(() => {
    if (consent === 'accepted') {
      initializePixel();
      window.fbq('trackSingle', PIXEL_ID, 'PageView');
    } else if (consent === 'rejected' && window.fbq) {
      window.fbq('consent', 'revoke');
    }
  }, [consent]);

  function updateConsent(value) {
    try {
      localStorage.setItem('levy-pixel-consent', value);
    } catch {}
    setConsent(value);
    setShowPrivacy(false);
  }

  function trackWhatsAppClick(position) {
    if (consent === 'accepted' && window.fbq) {
      window.fbq('trackSingle', PIXEL_ID, 'Lead', {
        content_name: 'LEVY PROMOS',
        content_category: 'Grupo WhatsApp',
        button_position: position
      });
    }
  }

  return <div className="lp-campaign"><main className="lp-content">
    <header className="lp-brand"><div className="lp-brand-copy"><strong>LEVY<span> PROMOS</span></strong><p>ACHADOS DO DAVY LEVY</p></div></header>
    <section className="lp-hero">
      <p className="lp-badge"><i aria-hidden="true" /> SEU PRÓXIMO ACHADO ESTÁ AQUI</p>
      <h1>Pare de pagar caro.<br /><span>Comece a aproveitar.</span></h1>
      <div className="lp-photo-space lp-photo-ready"><img src="/images/levy-promos-davy.webp" alt="Davy Levy com perfumes, tênis e produtos de tecnologia" width="1122" height="1402" fetchPriority="high" /></div>
      <a className="lp-join" href={groupUrl} onClick={() => trackWhatsAppClick('hero')}><svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M21 11.5a9 9 0 0 1-13.4 7.8L3 21l1.7-4.6A9 9 0 1 1 21 11.5Z"/><path d="M8 7c-2 3 3 8 6 8l2-2-3-1-1 1-2-2 1-1-1-3Z"/></svg>Entrar no grupo VIP grátis<span aria-hidden="true">→</span></a>
      <p className="lp-reassurance">100% gratuito · Entre pelo WhatsApp · Saia quando quiser</p>
    </section>
    <section className="lp-categories" aria-labelledby="lp-categories-title"><p className="lp-eyebrow">ACHADOS PARA TODOS OS DIAS</p><h2 id="lp-categories-title">Ofertas para você e para sua casa</h2><p>Perfumes masculinos e femininos, tênis, roupas, eletrônicos, eletrodomésticos e utilidades para casa. Tudo reunido no LEVY PROMOS para você encontrar oportunidades de comprar mais barato.</p><div className="lp-category-grid">
      <div><img src="/images/promos-perfumes.webp" alt="" width="1254" height="1254" loading="lazy" decoding="async" /><strong>Perfumes e cuidados pessoais</strong></div>
      <div><img src="/images/promos-roupas.webp" alt="" width="1254" height="1254" loading="lazy" decoding="async" /><strong>Tênis e roupas</strong></div>
      <div><img src="/images/promos-eletronicos.webp" alt="" width="1254" height="1254" loading="lazy" decoding="async" /><strong>Celulares e eletrônicos</strong></div>
      <div><img src="/images/promos-eletrodomesticos.webp" alt="" width="1254" height="1254" loading="lazy" decoding="async" /><strong>Eletrodomésticos</strong></div>
      <div><img src="/images/promos-cozinha.webp" alt="" width="1536" height="768" loading="lazy" decoding="async" /><strong>Casa e cozinha</strong></div>
    </div></section>
    <section className="lp-benefits" aria-labelledby="lp-benefits-title"><p className="lp-eyebrow">MENOS PROCURA. MAIS ACHADOS.</p><h2 id="lp-benefits-title">O que você encontra no grupo</h2>
      <div className="lp-benefit"><span aria-hidden="true">🏷️</span><div><h3>Ofertas para sua rotina</h3><p>Produtos de diferentes categorias para a casa, os cuidados pessoais e o dia a dia.</p></div></div>
      <div className="lp-benefit"><span aria-hidden="true">🎟️</span><div><h3>Cupons para aproveitar</h3><p>Acompanhe cupons e oportunidades de desconto, conforme as condições de cada loja.</p></div></div>
      <div className="lp-benefit"><span aria-hidden="true">📲</span><div><h3>Tudo direto no WhatsApp</h3><p>Receba os achados com links para conferir os detalhes e comprar na loja parceira.</p></div></div>
    </section>
    <section className="lp-note"><h2>Você escolhe. Você decide.</h2><p>Entre, acompanhe as ofertas e aproveite quando fizer sentido para você. Participar do grupo não exige nenhuma compra.</p></section>
    <section className="lp-final-cta"><h2>Seu próximo achado pode estar no grupo.</h2><a className="lp-join" href={groupUrl} onClick={() => trackWhatsAppClick('footer')}>Quero entrar no grupo VIP <span aria-hidden="true">→</span></a><p className="lp-reassurance">É grátis. Entre e acompanhe as ofertas.</p></section>
    <footer>
      <strong>LEVY PROMOS</strong>
      <p>Uma seleção de achados por Davy Levy.</p>
      <small>Ofertas, preços e estoques podem mudar. Confira as condições no anúncio da loja. O LEVY PROMOS é 100% gratuito. Alguns links são de afiliados e podem gerar comissões, sem custo adicional para você.</small>
      <p>
        <button
          type="button"
          onClick={() => setShowPrivacy(true)}
          style={{
            background: 'transparent',
            color: '#94a3b8',
            border: 'none',
            textDecoration: 'underline',
            cursor: 'pointer',
            fontSize: '12px'
          }}
        >
          Preferências de privacidade
        </button>
      </p>
    </footer>

    {(consent === null || showPrivacy) && (
      <aside
        aria-label="Preferências de privacidade"
        style={{
          position: 'fixed',
          bottom: '12px',
          left: '12px',
          right: '12px',
          maxWidth: '460px',
          margin: '0 auto',
          background: '#101827',
          color: '#ffffff',
          border: '1px solid #334155',
          borderRadius: '14px',
          padding: '16px',
          zIndex: 9999,
          boxShadow: '0 8px 30px rgba(0,0,0,.4)',
          fontSize: '13px'
        }}
      >
        <strong>Sua privacidade</strong>
        <p style={{ margin: '8px 0 12px', lineHeight: 1.5 }}>
          Utilizamos tecnologias da Meta para medir visitas,
          cliques e o desempenho dos nossos anúncios.
          Você pode aceitar ou recusar esse rastreamento
          sem perder o acesso ao grupo.
        </p>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            type="button"
            onClick={() => updateConsent('rejected')}
            style={{
              flex: 1,
              padding: '10px',
              background: '#1e293b',
              color: '#fff',
              border: '1px solid #475569',
              borderRadius: '8px',
              cursor: 'pointer'
            }}
          >
            Recusar
          </button>
          <button
            type="button"
            onClick={() => updateConsent('accepted')}
            style={{
              flex: 1,
              padding: '10px',
              background: '#1e293b',
              color: '#fff',
              border: '1px solid #475569',
              borderRadius: '8px',
              cursor: 'pointer'
            }}
          >
            Aceitar
          </button>
        </div>
      </aside>
    )}
  </main></div>;
}
