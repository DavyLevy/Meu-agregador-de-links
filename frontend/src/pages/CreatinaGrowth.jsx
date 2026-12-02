import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const title = 'Creatina Monohidratada Growth Supplements – 500g';
const photos = [1, 2, 3, 4].map(n => `/produtos/creatina-growth-500g/${n}.webp`);
const benefits = [
  '💪 Auxilia no desempenho durante exercícios de alta intensidade e curta duração.',
  '🏋️ Excelente opção para complementar a rotina de treinos.',
  '⚡ 5.000 mg de creatina por porção, conforme a tabela nutricional.',
  '🥤 Sem sabor, fácil de incluir na rotina alimentar.',
  '📦 Embalagem econômica com 100 porções de 5 g.',
];
const specs = [['Marca', 'Growth Supplements'], ['Tipo', 'Creatina monohidratada'], ['Peso líquido', '500 g'], ['Formato', 'Suplemento alimentar em pó'], ['Sabor', 'Neutro']];

export function CreatinaCard() {
  return <Link className="shop-product" to="/loja/suplementos/creatina-growth-500g">
    <img src={photos[0]} alt={title} />
    <div><small>MERCADO LIVRE</small><h2>{title}</h2><p>Consultar preço na loja</p><span>Ver produto</span></div>
  </Link>;
}

export default function CreatinaGrowth() {
  const [selected, setSelected] = useState(0);
  return <div className="page-shell"><main className="page-inner shop">
    <Link className="shop-back" to="/loja/suplementos">Voltar para Suplementos</Link>
    <p className="shop-kicker">SELEÇÃO DO DAVY LEVY</p>
    <div className="shop-gallery">
      <img className="shop-main-photo" src={photos[selected]} alt={`${title} — foto ${selected + 1}`} />
      <div className="shop-thumbs">{photos.map((src, i) => <button key={src} onClick={() => setSelected(i)} aria-label={`Ver foto ${i + 1}`} aria-pressed={selected === i}><img src={src} alt="" /></button>)}</div>
    </div>
    <h1>{title}</h1>
    <p>Potencialize seus treinos com a Creatina Monohidratada da Growth Supplements. Ideal para quem pratica musculação e atividades físicas de alta intensidade e busca melhorar seu desempenho físico.</p>
    <section className="shop-panel"><h2>Principais benefícios</h2><ul>{benefits.map(b => <li key={b}>{b}</li>)}</ul></section>
    <section className="shop-panel"><h2>Especificações</h2><dl>{specs.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl><p>Não contém quantidades significativas de açúcares, carboidratos, gorduras e sódio.</p></section>
    <section className="shop-panel"><h2>Modo de consumo</h2><p>Siga as orientações do fabricante ou de um profissional de saúde.</p></section>
    <p>Qualidade e praticidade para complementar sua rotina de treinos!</p>
    <section className="shop-panel shop-purchase"><p>Disponível no Mercado Livre</p><h2>Consultar preço na loja</h2><a className="shop-cta" href="https://meli.la/1jUuAFE" target="_blank" rel="sponsored noopener noreferrer">Comprar esse produto</a><small>A compra é concluída na loja parceira. Confira o preço e a disponibilidade no anúncio. Este é um link de afiliado.</small></section>
  </main></div>;
}
