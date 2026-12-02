import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const title = 'Kit de Utensílios de Cozinha 19 Peças – Silicone, Madeira e Inox';
const photos = [1, 2, 3, 4].map(n => `/produtos/kit-cozinha-19-pecas/${n}.webp`);
const features = [
  '🍳 Kit com 19 peças.',
  '🥄 Utensílios de silicone com cabos de madeira.',
  '🔪 Facas em aço inox.',
  '🛡️ Utensílios de silicone que ajudam a preservar panelas antiaderentes.',
  '🧼 Praticidade na organização e limpeza.',
  '✨ Design moderno na cor preta.',
  '📦 Suporte organizador.',
];

export function KitCozinhaCard() {
  return <Link className="shop-product" to="/loja/casa/kit-cozinha-19-pecas">
    <img src={photos[0]} alt={title} />
    <div><small>MERCADO LIVRE</small><h2>{title}</h2><p>Consultar preço na loja</p><span>Ver produto</span></div>
  </Link>;
}

export default function KitCozinha() {
  const [selected, setSelected] = useState(0);
  return <div className="page-shell"><main className="page-inner shop">
    <Link className="shop-back" to="/loja/casa">Voltar para Utensílios de casa</Link>
    <p className="shop-kicker">SELEÇÃO DO DAVY LEVY</p>
    <div className="shop-gallery">
      <img className="shop-main-photo" src={photos[selected]} alt={`${title} — foto ${selected + 1}`} />
      <div className="shop-thumbs">{photos.map((src, i) => <button key={src} onClick={() => setSelected(i)} aria-label={`Ver foto ${i + 1}`} aria-pressed={selected === i}><img src={src} alt="" /></button>)}</div>
    </div>
    <h1>{title}</h1>
    <p>Transforme sua cozinha com um conjunto moderno, elegante e funcional. Ideal para preparar suas receitas favoritas com mais praticidade e manter a bancada organizada.</p>
    <section className="shop-panel"><h2>Principais características</h2><ul>{features.map(item => <li key={item}>{item}</li>)}</ul></section>
    <p>Uma excelente opção para renovar sua cozinha, montar seu enxoval ou presentear alguém especial.</p>
    <section className="shop-panel shop-purchase"><p>Disponível no Mercado Livre</p><h2>Consultar preço na loja</h2><a className="shop-cta" href="https://meli.la/1LWFb6m" target="_blank" rel="sponsored noopener noreferrer">Comprar esse produto</a><small>A compra é concluída na loja parceira. Confira o preço e a disponibilidade no anúncio. Este é um link de afiliado.</small></section>
  </main></div>;
}
