import { describe, expect, it } from 'vitest';
import { fotos, videos } from '@/contenido';
import { textos } from '@/contenido/textos';

describe('videos de la galería', () => {
  it('reparte las cinco fotos entre los dos lugares', () => {
    const de = (lugar: string) => videos.filter((v) => v.lugar === lugar).map((v) => v.id);
    expect(de('baja')).toEqual(['portada', 'safari', 'apnea']);
    expect(de('zihuatanejo')).toEqual(['buceo', 'nocturno']);
    expect(videos).toHaveLength(Object.keys(fotos).length);
  });

  it('cada reel es el de la publicación de donde salió su foto', () => {
    for (const v of videos)
      if ('reel' in v) expect(fotos[v.id].origen).toBe(`https://www.instagram.com/reel/${v.reel}/`);
  });

  it.each(['es', 'en'] as const)('"%s" tiene un pie por video', (idioma) => {
    expect(Object.keys(textos[idioma].galeria.pies).sort()).toEqual(videos.map((v) => v.id).sort());
  });
});
