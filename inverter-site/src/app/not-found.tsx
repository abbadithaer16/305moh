import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { dict } from '@/lib/site';

export default function NotFound() {
  return (
    <>
      <Header base="/" />
      <main id="main" className="container-page grid min-h-[60dvh] place-content-center justify-items-center gap-5 py-20 text-center">
        <h1 className="text-3xl font-bold">{dict.notFound.title}</h1>
        <p className="text-lg">{dict.notFound.text}</p>
        <a href="/" className="btn btn-lime">
          {dict.notFound.home}
        </a>
      </main>
      <Footer />
    </>
  );
}
