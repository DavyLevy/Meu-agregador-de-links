import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const title = 'Testo Essencial Labs – 60 Cápsulas | Feno Grego, Arginina, Boro e ZMA';
const photos = [1, 2, 3, 4].map(n => `/produtos/testo-essencial-labs/${n}.webp`);
const features = [
  '💪 Zinco, que auxilia na síntese de proteínas.',
  '⚡ Magnésio e vitamina B6, que auxiliam no metabolismo energético.',
  '🛡️ Zinco e vitamina B6, que auxiliam no funcionamento do sistema imunológico.',
  '🌿 Fórmula com extrato de feno-grego.',
  '🌾 Não contém glúten.',
  '📦 Embalagem com 60 cápsulas e rendimento de 30 porções.',
];
const composition = [['Vitamina B6', '1,3 mg'], ['Zinco', '11 mg'], ['Magnésio', '42 mg'], ['Arginina', '80 mg'], ['Boro', '8 mg'], ['Saponinas', '200 mg']];

export function TestoCard() {
  return <Link className="shop-product" to="/loja/suplementos/testo-essencial-labs">
    <img src={photos[0]} alt={title} />
    <div><small>MERCADO LIVRE</small><h2>{title}</h2><p>Consultar preço na loja</p><span>Ver produto</span></div>
  </Link>;
}

export default function TestoEssencial() {
  const [selected, setSelected] = useState(0);
  return <div className="page-shell"><main className="page-inner shop">
    <Link className="shop-back" to="/loja/suplementos">Voltar para Suplementos</Link>
    <p className="shop-kicker">SELEÇÃO DO DAVY LEVY</p>
    <div className="shop-gallery">
      <img className="shop-main-photo" src={photos[selected]} alt={`${title} — foto ${selected + 1}`} />
      <div className="shop-thumbs">{photos.map((src, i) => <button key={src} onClick={() => setSelected(i)} aria-label={`Ver foto ${i + 1}`} aria-pressed={selected === i}><img src={src} alt="" /></button>)}</div>
    </div>
    <h1>{title}</h1>
    <p>Complemente sua rotina de suplementação com o Testo da Essencial Labs, uma fórmula que combina extrato de feno-grego, arginina, boro, zinco, magnésio e vitamina B6.</p>
    <section className="shop-panel"><h2>Principais características</h2><ul>{features.map(item => <li key={item}>{item}</li>)}</ul></section>
    <section className="shop-panel"><h2>Composição por porção de 2 cápsulas</h2><dl>{composition.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></section>
    <section className="shop-panel"><h2>Modo de consumo</h2><p>Conforme o fabricante, ingerir duas cápsulas ao dia ou seguir a orientação de um médico ou nutricionista.</p></section>
    <p>Praticidade para complementar sua alimentação e rotina de bem-estar.</p>
    <section className="shop-panel shop-purchase"><p>Disponível no Mercado Livre</p><h2>Consultar preço na loja</h2><a className="shop-cta" href="https://meli.la/1SKbid5" target="_blank" rel="sponsored noopener noreferrer">Comprar esse produto</a><small>A compra é concluída na loja parceira. Confira o preço e a disponibilidade no anúncio. Este é um link de afiliado.</small></section>
  </main></div>;
}
