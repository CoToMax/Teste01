import { useState } from "react";
import { Layout } from "@/components/layout";
import { MemeCard } from "@/components/meme-card";
import { Search } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { fetchMemes } from "@/lib/api";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

export default function Home() {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;
  
  const { data: allMemes = [], isLoading, error } = useQuery({
    queryKey: ['memes', search],
    queryFn: () => fetchMemes(search),
  });

  const totalPages = Math.ceil(allMemes.length / itemsPerPage);
  const currentMemes = allMemes.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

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
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-black" />
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <span className="w-3 h-3 bg-accent rounded-full animate-pulse"/>
            ÚLTIMOS MEMES
          </h2>
        </div>

        {isLoading ? (
          <div className="text-center py-20">
            <p className="text-xl font-bold text-muted-foreground">Carregando...</p>
          </div>
        ) : error ? (
          <div className="text-center py-20 bg-white border-4 border-black border-dashed">
            <p className="text-xl font-bold text-red-600">Erro ao carregar memes.</p>
          </div>
        ) : allMemes.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {currentMemes.map(meme => (
                <MemeCard key={meme.id} meme={meme} />
              ))}
            </div>
            
            {totalPages > 1 && (
              <Pagination className="mt-8">
                <PaginationContent className="bg-white border-4 border-black p-2 shadow-hard">
                  <PaginationItem>
                    <PaginationPrevious 
                      href="#" 
                      onClick={(e) => {
                        e.preventDefault();
                        handlePageChange(currentPage - 1);
                      }}
                      className={currentPage === 1 ? "pointer-events-none opacity-50" : ""}
                    />
                  </PaginationItem>
                  
                  {Array.from({ length: totalPages }).map((_, index) => {
                    const page = index + 1;
                    return (
                      <PaginationItem key={page}>
                        <PaginationLink
                          href="#"
                          isActive={currentPage === page}
                          onClick={(e) => {
                            e.preventDefault();
                            handlePageChange(page);
                          }}
                          className={currentPage === page ? "bg-primary text-white hover:bg-primary hover:text-white border-2 border-black" : "hover:bg-gray-100"}
                        >
                          {page}
                        </PaginationLink>
                      </PaginationItem>
                    );
                  })}

                  <PaginationItem>
                    <PaginationNext 
                      href="#" 
                      onClick={(e) => {
                        e.preventDefault();
                        handlePageChange(currentPage + 1);
                      }}
                      className={currentPage === totalPages ? "pointer-events-none opacity-50" : ""}
                    />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            )}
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
