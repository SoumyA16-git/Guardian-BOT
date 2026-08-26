import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import FramerOverlay from "./components/FramerOverlay";
import Commands from "./components/Commands";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import Action from "./components/Action";
import Developers from "./components/Developers";
import Features2 from "./components/Features2";
import Features1 from "./components/Features1";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import Security from "./pages/Security";
import "./index.css";

function MainSite() {
  return (
    <div
      id="main"
      data-framer-hydrate-v2='{"routeId":"augiA20Il","localeId":"default","breakpoints":[{"hash":"72rtr7","mediaQuery":"(min-width: 1200px)"},{"hash":"162mg2v","mediaQuery":"(min-width: 810px) and (max-width: 1199px)"},{"hash":"lr3eb8","mediaQuery":"(max-width: 809px)"}]}'
      data-framer-ssr-released-at="2026-04-21T12:25:51.093Z"
      data-framer-page-optimized-at="2026-04-26T11:01:44.242Z"
      data-framer-generated-page
    >
      <div
        data-framer-root
        className="framer-yLw68 framer-MvR3w framer-dXmIC framer-8RIt2 framer-Fj52Z framer-y6s0a framer-FsESr framer-k4Vu5 framer-72rtr7"
        style={{
          minHeight: `100vh`,
          width: `auto`,
        }}
      >
        <div className="framer-46bmxe-container">
          <div className="ssr-variant hidden-lr3eb8">
            <div
              className="framer-XkIhK framer-j18kkp framer-v-j18kkp"
              data-border="true"
              data-framer-name="Desktop"
              style={{
                "--border-bottom-width": `1px`,
                "--border-color": `var(--token-d559605d-d2a3-4776-a2c1-0436ceda3b18, rgba(255, 255, 255, 0.15))`,
                "--border-left-width": `0px`,
                "--border-right-width": `0px`,
                "--border-style": `solid`,
                "--border-top-width": `0px`,
                backdropFilter: `blur(7px)`,
                backgroundColor: `rgba(0, 0, 0, 0.7)`,
                width: `100%`,
                opacity: `1`,
              }}
            >
              <Navbar />
            </div>
          </div>
        </div>
        <Hero />
        <Commands />
        <Features1 />
        <Features2 />
        <Developers />
        <Action />
        <FAQ />
        <Footer />
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <>
        <div>
          <Routes>
            <Route path="/" element={<MainSite />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/security" element={<Security />} />
          </Routes>
          
          <style
            data-framer-html-style={{}}
            dangerouslySetInnerHTML={{
              __html: "html body { background: rgb(0, 0, 0); }",
            }}
          />
          <div id="overlay" />
        </div>
        <FramerOverlay />

        <div
          id="svg-templates"
          style={{
            position: `absolute`,
            overflow: `hidden`,
            bottom: `0`,
            left: `0`,
            width: `0`,
            height: `0`,
            zIndex: `0`,
            contain: `strict`,
          }}
          aria-hidden="true"
        ></div>
      </>
    </Router>
  );
}
export default App;
