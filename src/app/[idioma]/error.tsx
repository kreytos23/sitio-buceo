'use client';

import { useParams } from 'next/navigation';
import { esIdioma } from '@/dominio/idioma';
import { Fallo } from '@/secciones/Fallo';

export default function Error({ retry }: { retry: () => void }) {
  const { idioma } = useParams<{ idioma: string }>();
  return <Fallo idioma={esIdioma(idioma) ? idioma : 'es'} reintentar={retry} />;
}
