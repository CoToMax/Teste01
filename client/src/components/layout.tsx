import { Link, useLocation } from "wouter";
import { Search } from "lucide-react";
import { ReactNode } from "react";

export function Layout({ children }: { children: ReactNode }) {
  const [location] = useLocation();

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-white">
      <header className="sticky top-0 z-50 w-full border-b-4 border-black bg-white">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <Link href="/" className="text-2xl font-display font-bold uppercase tracking-tighter hover:text-primary transition-colors flex items-center gap-2 cursor-pointer">
            <span className="bg-primary text-white px-2 py-1 shadow-hard-sm transform -rotate-2">MEMES</span>
            <span className="transform rotate-1">ENGRAÇADOS</span>
          </Link>
          
          <nav className="hidden md:flex items-center gap-6 font-medium">
            <Link href="/" className={`hover:underline decoration-4 decoration-secondary underline-offset-4 cursor-pointer ${location === '/' ? 'text-primary' : ''}`}>
              Galeria
            </Link>
            <a href="#" className="hover:underline decoration-4 decoration-accent underline-offset-4">Sobre</a>
            <a href="#" className="hover:underline decoration-4 decoration-primary underline-offset-4">Enviar</a>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {children}
      </main>

      <footer className="border-t-4 border-black bg-white py-12 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p className="font-display font-bold text-xl mb-4">O MUSEU DA CULTURA DA INTERNET</p>
          <p className="text-muted-foreground">Curando os melhores artefatos digitais desde 2024.</p>
        </div>
      </footer>
    </div>
  );
}
