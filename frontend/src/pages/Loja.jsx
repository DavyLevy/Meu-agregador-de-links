import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './loja.css';
import CatalogProduct, { CatalogCards, products } from './CatalogProduct';
import TestoEssencial, { TestoCard } from './TestoEssencial';
import KitCozinha, { KitCozinhaCard } from './KitCozinha';
import CreatinaGrowth, { CreatinaCard } from './CreatinaGrowth';
const categories = [['eletronicos','Eletrônicos','⌚'],['suplementos','Suplementos e Nutrição','💪'],['casa','Casa, cozinha e móveis','🏠'],['eletrodomesticos','Eletrodomésticos','🧺'],['cuidados-pessoais','Cuidados pessoais','🪒'],['ferramentas','Ferramentas','🛠️'],['cama-banho','Cama e banho','🛏️'],['roupa-masculina','Roupa masculina','👕'],['roupa-feminina','Roupa feminina','👗'],['perfumaria','Perfumaria','🧴'],['maquiagem','Maquiagem','💄']];
const photos=[1,2,3,4].map(n=>`/produtos/apple-watch-rosa/${n}.webp`);
const title='Apple Watch 46 mm – Alumínio Rosa Dourado';
const benefits=['Bateria com autonomia de até 24 horas.','Monitoramento da frequência cardíaca e dos sinais vitais.','Acompanhamento e pontuação da qualidade do sono.','Monitoramento de atividades físicas e exercícios.','Tela super-resistente.','Integração com iPhone e recebimento de notificações.','Carregamento magnético rápido.','Design premium em alumínio rosa dourado.'];
export default function Loja(){
 const {pathname}=useLocation(); const [selected,setSelected]=useState(0);
 const product=pathname==='/loja/eletronicos/apple-watch-rosa';
 const slug=pathname.split('/')[2]; const category=categories.find(c=>c[0]===slug);
 const catalogProduct=products.find(p=>pathname===`/loja/${p.category}/${p.slug}`);
 if(catalogProduct) return <CatalogProduct product={catalogProduct} categoryName={category?.[1]} />;
 if(pathname==='/loja/casa/kit-cozinha-19-pecas') return <KitCozinha />;
 if(pathname==='/loja/suplementos/testo-essencial-labs') return <TestoEssencial />;
 if(pathname==='/loja/suplementos/creatina-growth-500g') return <CreatinaGrowth />;
 return <div className="page-shell"><main className="page-inner shop">
 <Link className="shop-back" to={product?'/loja/eletronicos':category?'/loja':'/'}>{product?'Voltar para Eletrônicos':category?'Todas as categorias':'Voltar ao início'}</Link>
 <p className="shop-kicker">SELEÇÃO DO DAVY LEVY</p>
 {product?<>
 <div className="shop-gallery"><img className="shop-main-photo" src={photos[selected]} alt={`${title} — foto ${selected+1}`} /><div className="shop-thumbs">{photos.map((src,i)=><button key={src} onClick={()=>setSelected(i)} aria-label={`Ver foto ${i+1}`} aria-pressed={selected===i}><img src={src} alt="" /></button>)}</div></div>
 <h1>{title}</h1><p>Elegância, inovação e tecnologia avançada no seu pulso. Acompanhe sua saúde, monitore seus exercícios, melhore a qualidade do seu sono e mantenha-se conectado com muito mais praticidade.</p>
 <section className="shop-panel"><h2>Principais benefícios</h2><ul>{benefits.map(b=><li key={b}>{b}</li>)}</ul></section>
 <section className="shop-panel"><h2>Especificações</h2><dl>{[['Marca','Apple'],['Tamanho da caixa','46 mm'],['Material','Alumínio'],['Cor','Rosa dourado'],['Pulseira','Esportiva rosa-claro'],['Tamanho da pulseira','M/G']].map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></section>
 <section className="shop-panel"><h2>Conteúdo da embalagem</h2><ul><li>1 Apple Watch.</li><li>1 pulseira esportiva.</li><li>1 cabo magnético para recarga rápida USB-C.</li></ul></section>
 <p>Tecnologia, saúde, conectividade e sofisticação em um único dispositivo.</p>
 <section className="shop-panel shop-purchase"><p>Disponível na Amazon</p><h2>R$ 3.598,20 à vista</h2><p>No Pix ou NuPay (Débito ou Limite Adicional).<br />Ou 10x de R$ 399,80 sem juros.<br />Total parcelado: R$ 3.998,00.</p><a className="shop-cta" href="https://amzzn.me/6Zo4EJez39zy" target="_blank" rel="sponsored noopener noreferrer">Comprar esse produto</a><small>A compra é concluída na loja parceira. Preço informado em 30/11/2026, sujeito a alteração. Confira o modelo, o preço e a disponibilidade no anúncio. Este é um link de afiliado.</small></section>
 </>:category?<><h1>{category[1]}</h1><p>Escolha um produto para conhecer os detalhes.</p>{slug==='eletronicos'?<div className="shop-grid"><Link className="shop-product" to="/loja/eletronicos/apple-watch-rosa"><img src={photos[0]} alt={title}/><div><small>AMAZON</small><h2>{title}</h2><p><strong>R$ 3.598,20</strong><br />à vista</p><span>Ver produto</span></div></Link><CatalogCards category={slug} /></div>:slug==='casa'?<div className="shop-grid"><KitCozinhaCard /><CatalogCards category={slug} /></div>:slug==='suplementos'?<div className="shop-grid"><CreatinaCard /><TestoCard /><CatalogCards category={slug} /></div>:products.some(p=>p.category===slug)?<div className="shop-grid"><CatalogCards category={slug} /></div>:<div className="shop-panel"><h2>Novos achados em breve</h2><p>Os produtos desta categoria serão adicionados aqui.</p></div>}</>:<><h1>Minha Loja</h1><p>Encontre seus próximos favoritos. Escolha uma categoria para começar.</p><div className="shop-grid">{categories.map(([id,name,icon])=><Link className="shop-category" key={id} to={`/loja/${id}`}><span aria-hidden="true">{icon}</span><h2>{name}</h2><small>{(['eletronicos','suplementos','casa'].includes(id)||products.some(p=>p.category===id))?'Explorar produtos':'Em breve'}</small></Link>)}</div></>}
 </main></div>
}
