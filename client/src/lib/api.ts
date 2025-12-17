import type { Meme } from "@shared/schema";

export async function fetchMemes(search?: string): Promise<Meme[]> {
  const url = search 
    ? `/api/memes?search=${encodeURIComponent(search)}`
    : '/api/memes';
  
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Failed to fetch memes');
  }
  return response.json();
}

export async function fetchMemeById(id: number): Promise<Meme> {
  const response = await fetch(`/api/memes/${id}`);
  if (!response.ok) {
    throw new Error('Failed to fetch meme');
  }
  return response.json();
}
