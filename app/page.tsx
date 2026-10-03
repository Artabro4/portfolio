import SkipLink from '@/components/SkipLink';
import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import BuildLog from '@/components/build-log/BuildLog';
import StackSection from '@/components/StackSection';
import Newsletter from '@/components/Newsletter';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <SkipLink />
      <Nav />
      <main id="content">
        <Hero />
        <BuildLog />
        <StackSection />
        <Newsletter />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
