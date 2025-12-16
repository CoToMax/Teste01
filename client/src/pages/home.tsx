import { useState } from "react";
import { Layout } from "@/components/layout";
import { MemeCard } from "@/components/meme-card";
import { memes } from "@/lib/data";
import { Search, Filter, ChevronDown } from "lucide-react";

export default function Home() {
  const [search, setSearch] = useState("");
  
  const filteredMemes = memes.filter(meme => {
    const query = search.toLowerCase();
    return (
      meme.title.toLowerCase().includes(query) ||
      meme.ocrContent.toLowerCase().includes(query) ||
      meme.explanation.toLowerCase().includes(query) ||
      meme.tags.some(tag => tag.toLowerCase().includes(query))
    );
  });

  return (
    <Layout>
      <section className="mb-12 text-center max-w-2xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-black mb-6 leading-none">
          MEMES <span className="text-primary underline decoration-wavy decoration-accent">ENGRAÇADOS</span>
        </h1>
        <p className="text-lg text-muted-foreground mb-8">
          Uma coleção de artefatos digitais, decodificados e preservados para as futuras gerações.
        </p>
        
        <div className="relative max-w-xl mx-auto">
          <input
            type="text"
            placeholder="Pesquise por título, conteúdo ou tag..."
            className="w-full h-14 pl-12 pr-4 bg-white border-4 border-black shadow-hard text-lg font-medium focus:outline-none focus:translate-x-1 focus:translate-y-1 focus:shadow-none transition-all placeholder:text-gray-400"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-black" />
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <span className="w-3 h-3 bg-accent rounded-full animate-pulse"/>
            ÚLTIMOS LANÇAMENTOS
          </h2>
          <button className="flex items-center gap-2 font-bold text-sm hover:text-primary">
            <Filter className="w-4 h-4" />
            FILTRAR
          </button>
        </div>

        {filteredMemes.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {filteredMemes.map(meme => (
                <MemeCard key={meme.id} meme={meme} />
              ))}
            </div>
            
            <div className="flex justify-center">
              <button className="bg-white border-4 border-black px-8 py-3 font-bold text-lg shadow-hard hover:shadow-hard-lg hover:-translate-y-1 transition-all flex items-center gap-2">
                CARREGAR MAIS
                <ChevronDown className="w-5 h-5" />
              </button>
            </div>
          </>
        ) : (
          <div className="text-center py-20 bg-white border-4 border-black border-dashed">
            <p className="text-xl font-bold text-muted-foreground">Nenhum meme encontrado com essa vibe.</p>
          </div>
        )}
      </section>
    </Layout>
  );
}
