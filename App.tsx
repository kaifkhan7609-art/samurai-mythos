import { useState } from 'react';
import Seo from './components/Seo';
import SceneCanvas from './components/scene/SceneCanvas';
import Navbar from './components/ui/Navbar';
import Hero from './components/ui/Hero';
import ChapterJo from './components/ui/ChapterJo';
import ChapterHa from './components/ui/ChapterHa';
import ChapterKyu from './components/ui/ChapterKyu';
import SlashDivider from './components/ui/SlashDivider';
import Footer from './components/ui/Footer';
import LoadingScreen from './components/ui/LoadingScreen';
import { useScrollAnimations } from './hooks/useScrollAnimations';

export default function App() {
  const scrollProgress = useScrollAnimations();
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      <Seo />
      <LoadingScreen onDone={() => setLoaded(true)} />

      {/* Fixed 3D backdrop — stays pinned behind the scrolling content and reacts to scrollProgress */}
      <div className="fixed inset-0 z-0" aria-hidden="true">
        <SceneCanvas scrollProgress={scrollProgress} />
      </div>

      {/* Foreground scroll content */}
      <div className={`relative z-10 transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'}`}>
        <Navbar />
        <main>
          <Hero />

          <div className="bg-ink-gradient">
            <SlashDivider label="序 · Jo" />
            <ChapterJo />
            <SlashDivider label="破 · Ha" />
            <ChapterHa />
            <SlashDivider label="急 · Kyū" />
            <ChapterKyu />
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}
