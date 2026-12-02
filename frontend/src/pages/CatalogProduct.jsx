import React from 'react';
import { Link } from 'react-router-dom';
import products from './catalogoProdutos.json';
export { products };

export function CatalogCards({ category }) {
  return products.filter(p => p.category === category).map(p => <Link key={p.slug} className="shop-product" to={`/loja/${p.category}/${p.slug}`}>
    <div><h2>{p.title}</h2><p>Consultar preço na loja</p><span>Ver produto</span></div>
  </Link>);
}

export default function CatalogProduct({ product, categoryName }) {
  const links = product.links || [{ label: 'Consultar preço', url: product.url }];
  return <div className="page-shell"><main className="page-inner shop">
    <Link className="shop-back" to={`/loja/${product.category}`}>Voltar para {categoryName}</Link>
    <p className="shop-kicker">SELEÇÃO DO DAVY LEVY</p>
    <h1>{product.title}</h1>
    <section className="shop-panel"><h2>Sobre o produto</h2><p>{product.description}</p></section>
    <section className="shop-panel shop-purchase"><h2>Confira na loja parceira</h2>
      {links.map(link => <a key={link.url} className="shop-cta" style={{ marginBottom: 12 }} href={link.url} target="_blank" rel="sponsored noopener noreferrer">{link.label}</a>)}
      <small>Confira o preço atual, as opções e a disponibilidade no anúncio. A compra é concluída na loja parceira pelo meu link de afiliado.</small>
    </section>
  </main></div>;
}
