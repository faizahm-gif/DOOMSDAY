import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Footer from './components/Footer';
import { IntroLoader, RouteFlames } from './components/FlameLoader';
import Navbar from './components/Navbar';
import About from './pages/About';
import ArticleDetail from './pages/ArticleDetail';
import FAQ from './pages/FAQ';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import Search from './pages/Search';
import Section from './pages/Section';
import { SECTIONS } from './data/site';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);
  return null;
}

export default function App() {
  const { pathname } = useLocation();

  return (
    <>
      <IntroLoader />
      <RouteFlames />
      <ScrollToTop />
      <a href="#main" className="skip-link">Skip to content</a>
      <Navbar />
      <main id="main" key={pathname} className="page-enter">
        <Routes>
          <Route path="/" element={<Home />} />
          {Object.keys(SECTIONS).map((slug) => (
            <Route key={slug} path={`/${slug}`} element={<Section slug={slug} />} />
          ))}
          <Route path="/articles/:slug" element={<ArticleDetail />} />
          <Route path="/search" element={<Search />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
