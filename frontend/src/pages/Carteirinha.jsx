import React from "react";
import { Link } from "react-router-dom";
import "./carteirinha.css";

// Preencher apenas com os links e vídeos aprovados por Davy.
export const studentResources = {
  course: "https://moodle.ifrs.edu.br/",
  digital: "https://payment.ticto.app/O2B4D11CF?first=1&hash=PEED80&pid=AF604D991A&redirect=1",
  physical: "https://payment.ticto.app/O7BF2F445?first=1&hash=PEED80&pid=AF604D991A&redirect=1",
  documents: "",
  tutorial: "",
  courseTutorial: "",
};

function ResourceButton({ resource, children }) {
  const href = studentResources[resource];
  return href ? <a className="student-button" href={href} target="_blank" rel="noopener noreferrer">{children}</a> :
    <div><button className="student-button" disabled>{children}</button><small className="student-pending">Link pendente nesta prévia</small></div>;
}
function Tutorial({ resource, title }) {
  const src = studentResources[resource];
  return <div className="student-video">{src ? <video controls playsInline preload="metadata" src={src} aria-label={title} /> : <><span aria-hidden="true" className="student-play">▷</span><strong>{title}</strong><p>Tutorial em breve.</p></>}</div>;
}
export default function Carteirinha() {
  return <div className="page-shell"><main className="page-inner student-page">
    <Link to="/" className="student-back">Voltar ao início</Link>
    <header className="student-hero">
      <span className="student-eyebrow">GUIA DO DAVY LEVY</span>
      <div className="student-symbol" aria-hidden="true">🎓</div>
      <h1>Sua carteirinha,<br />passo a passo.</h1>
      <p>Separei os tutoriais e os acessos em um só lugar. Escolha por onde começar.</p>
      <a href="#matricula" className="student-button">Quero fazer minha carteirinha</a>
      <a href="#documentos" className="student-secondary">Já fiz meu pedido</a>
      <a href="#tutorial" className="student-text-link">Ver tutorial em vídeo</a>
    </header>
    <nav className="student-nav" aria-label="Etapas da carteirinha">
      <a href="#matricula">Matrícula</a><a href="#versao">Carteirinha</a><a href="#documentos">Documentos</a>
    </nav>
    <section id="tutorial" className="student-section">
      <span className="student-eyebrow">VEJA COMO FAZER</span><h2>Prefere acompanhar em vídeo?</h2><p>Assista ao tutorial e siga as etapas abaixo no seu ritmo.</p>
      <Tutorial resource="tutorial" title="Tutorial completo com Davy" />
    </section>
    <section id="matricula" className="student-section">
      <span className="student-eyebrow">PASSO 1 · MATRÍCULA</span><h2>Você já tem comprovante?</h2>
      <div className="student-options"><a className="student-choice" href="#curso"><strong>Quero conhecer o curso</strong><span>Veja como se matricular online.</span></a><a className="student-choice" href="#versao"><strong>Já tenho comprovante</strong><span>Vá para a escolha da carteirinha.</span></a></div>
      <div id="curso" className="student-subsection"><h3>Curso online gratuito</h3><p>Confira o curso, faça sua matrícula com seus dados e salve o comprovante emitido pela instituição.</p><ResourceButton resource="course">Acessar o curso gratuito</ResourceButton><Tutorial resource="courseTutorial" title="Como fazer a matrícula" /><p className="student-note">Antes de solicitar a carteirinha, confira no emissor se seu curso e comprovante atendem aos requisitos.</p></div>
    </section>
    <section id="versao" className="student-section">
      <span className="student-eyebrow">PASSO 2 · ESCOLHA SUA VERSÃO</span><h2>Digital ou física?</h2><p>Escolha a opção que você procura. Valores e condições devem ser conferidos na página do pedido.</p>
      <div className="student-versions"><article><span aria-hidden="true" className="student-format-icon">📱</span><h3>Carteirinha digital</h3><p>Acesse as informações e solicite a versão digital.</p><ResourceButton resource="digital">Quero a digital</ResourceButton></article><article><span aria-hidden="true" className="student-format-icon">🪪</span><h3>Carteirinha física</h3><p>Confira as condições de emissão e entrega da versão física.</p><ResourceButton resource="physical">Quero a física</ResourceButton></article></div>
    </section>
    <section id="documentos" className="student-section">
      <span className="student-eyebrow">PASSO 3 · CONCLUA SEU PEDIDO</span><h2>Envie seus documentos</h2><p>Depois de fazer o pedido, siga as orientações recebidas pelo emissor para preencher seus dados e anexar os documentos solicitados.</p><ResourceButton resource="documents">Acessar envio de documentos</ResourceButton><p className="student-note">O envio será feito no canal do emissor. Esta página não recebe seus documentos.</p>
      <details><summary>Já enviei. E agora?</summary><p>Acompanhe o e-mail informado no pedido e o canal de atendimento do emissor. Os prazos serão indicados por ele.</p></details>
    </section>
    <footer className="student-footer">Davy Levy · Tecnologia que facilita sua vida.<Link to="/">Voltar para todos os links</Link></footer>
  </main></div>;
}
