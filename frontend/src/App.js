import LevyPromos from "@/pages/LevyPromos";
import HubCapture from "@/pages/HubCapture";
import Loja from "@/pages/Loja";
import Carteirinha from "@/pages/Carteirinha";
import Kiva from "@/pages/Kiva";
import "@/App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import LinkInBio from "@/pages/LinkInBio";
import Promocoes from "@/pages/Promocoes";
import CatalogoPromocoes from "@/pages/CatalogoPromocoes";
import Videos from "@/pages/Videos";
import VideoSingle from "@/pages/VideoSingle";
import Ferramentas from "@/pages/Ferramentas";
import Apps from "@/pages/Apps";
import AppsAndroid from "@/pages/AppsAndroid";
import AppsIOS from "@/pages/AppsIOS";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LinkInBio />} />
          <Route path="/levy-promos" element={<LevyPromos />} />
          <Route path="/hub-capture" element={<HubCapture />} />
          <Route path="/loja/*" element={<Loja />} />
          <Route path="/carteirinha" element={<Carteirinha />} />
          <Route path="/kiva-ai" element={<Kiva />} />
          <Route path="/promocoes" element={<Promocoes />} />
          <Route path="/promocoes/:loja" element={<CatalogoPromocoes />} />
          <Route path="/videos" element={<Videos />} />
          <Route path="/ferramentas" element={<Navigate to="/videos" replace />} />
          <Route path="/ferramentas/:slug" element={<Ferramentas />} />
          <Route path="/v/:id" element={<VideoSingle />} />
          <Route path="/apps" element={<Apps />} />
          <Route path="/apps/android" element={<AppsAndroid />} />
          <Route path="/apps/ios" element={<AppsIOS />} />
          <Route path="/:slug" element={<VideoSingle />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
