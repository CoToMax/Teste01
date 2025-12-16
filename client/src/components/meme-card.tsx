import { Link } from "wouter";
import { Meme } from "@/lib/data";
import { Calendar, User } from "lucide-react";

export function MemeCard({ meme }: { meme: Meme }) {
  return (
    <Link href={`/meme/${meme.id}`} className="cursor-pointer group block bg-white border-4 border-black shadow-hard hover:shadow-hard-lg hover:-translate-y-1 transition-all duration-200 h-full flex flex-col">
      <div className="aspect-square w-full overflow-hidden border-b-4 border-black bg-gray-100 relative">
        <img 
          src={meme.imageUrl} 
          alt={meme.title}
          className="w-full h-full object-cover grayscale-0 group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-2 right-2 bg-accent text-white font-bold px-2 py-1 text-xs border-2 border-black shadow-hard-sm transform rotate-3">
          {meme.trend}
        </div>
      </div>
      
      <div className="p-4 flex-1 flex flex-col">
        <div className="flex items-center justify-between mb-2 text-xs font-bold text-muted-foreground uppercase tracking-wider">
          <span className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            {meme.date}
          </span>
          <span className="flex items-center gap-1 text-primary">
            <User className="w-3 h-3" />
            {meme.instagramProfile}
          </span>
        </div>
        
        <h3 className="font-display text-xl font-bold leading-tight mb-2 group-hover:text-primary transition-colors line-clamp-2">
          {meme.title}
        </h3>
        
        <p className="text-sm text-muted-foreground line-clamp-2 mb-4 flex-1">
          "{meme.ocrContent}"
        </p>
        
        <div className="flex flex-wrap gap-2 mt-auto">
          {meme.tags.slice(0, 3).map(tag => (
            <span key={tag} className="bg-secondary/10 text-secondary-foreground px-2 py-0.5 text-xs font-bold border border-black rounded-sm">
              #{tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
