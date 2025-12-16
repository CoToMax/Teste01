import { useRoute } from "wouter";
import { Layout } from "@/components/layout";
import { memes } from "@/lib/data";
import NotFound from "@/pages/not-found";
import { ArrowLeft, Tag, Info, Globe, TrendingUp, MessageCircle } from "lucide-react";
import { Link } from "wouter";

export default function MemeDetail() {
  const [match, params] = useRoute("/meme/:id");
  
  if (!match) return <NotFound />;
  
  const meme = memes.find(m => m.id === params.id);
  
  if (!meme) return <NotFound />;

  return (
    <Layout>
      <Link href="/" className="inline-flex items-center gap-2 font-bold hover:text-primary mb-8 group cursor-pointer">
        <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
        VOLTAR PARA GALERIA
      </Link>

      <div className="grid lg:grid-cols-2 gap-12 items-start">
        {/* Left Column: Image */}
        <div className="bg-white p-4 border-4 border-black shadow-hard-lg rotate-1 sticky top-24">
          <div className="aspect-square w-full overflow-hidden border-2 border-black bg-gray-100">
            <img 
              src={meme.imageUrl} 
              alt={meme.title}
              className="w-full h-full object-contain"
            />
          </div>
          <div className="mt-4 flex justify-between items-center font-mono text-sm">
            <span>ID: {meme.id.padStart(4, '0')}</span>
            <span className="bg-black text-white px-2 py-0.5">OCR VERIFICADO</span>
          </div>
        </div>

        {/* Right Column: Details */}
        <div className="space-y-8">
          <div>
            <div className="flex flex-wrap gap-2 mb-4">
              {meme.tags.map(tag => (
                <span key={tag} className="bg-secondary text-white px-3 py-1 font-bold text-sm border-2 border-black shadow-hard-sm">
                  #{tag}
                </span>
              ))}
            </div>
            <h1 className="text-4xl md:text-5xl font-black leading-tight mb-2 text-primary">
              {meme.title}
            </h1>
            <div className="flex items-center gap-2 text-muted-foreground font-medium">
              <span>Fonte: {meme.instagramProfile}</span>
              <span>•</span>
              <span>{meme.date}</span>
            </div>
          </div>

          <div className="bg-white border-4 border-black p-6 shadow-hard-sm space-y-6">
            <section>
              <h3 className="flex items-center gap-2 text-xl font-bold mb-3 border-b-2 border-black pb-2">
                <Info className="w-5 h-5" />
                CONTEÚDO OCR
              </h3>
              <p className="font-mono text-lg bg-gray-100 p-4 border-2 border-dashed border-gray-300">
                "{meme.ocrContent}"
              </p>
            </section>

            <section>
              <h3 className="flex items-center gap-2 text-xl font-bold mb-3 border-b-2 border-black pb-2">
                <Globe className="w-5 h-5" />
                EXPLICAÇÃO
              </h3>
              <p className="text-lg leading-relaxed">
                {meme.explanation}
              </p>
            </section>

            <section className="grid sm:grid-cols-2 gap-6">
              <div>
                <h3 className="flex items-center gap-2 text-lg font-bold mb-2 text-accent">
                  <TrendingUp className="w-4 h-4" />
                  TENDÊNCIA
                </h3>
                <p>{meme.trend}</p>
              </div>
              <div>
                <h3 className="flex items-center gap-2 text-lg font-bold mb-2 text-secondary">
                  <Tag className="w-4 h-4" />
                  REF. CULTURAL
                </h3>
                <p>{meme.culturalReference}</p>
              </div>
            </section>

            <section>
              <h3 className="flex items-center gap-2 text-xl font-bold mb-3 border-b-2 border-black pb-2">
                <MessageCircle className="w-5 h-5" />
                COMENTÁRIO DO CURADOR
              </h3>
              <p className="italic text-muted-foreground border-l-4 border-primary pl-4 py-1">
                {meme.comment}
              </p>
            </section>
          </div>
        </div>
      </div>
    </Layout>
  );
}
