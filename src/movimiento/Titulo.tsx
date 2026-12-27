'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useRef } from 'react';

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

type Props = { como?: 'h1' | 'h2'; className?: string; children: string };

/** Separar las letras apaga el kerning («Va» se abre y el título se ensancha): se mide antes y se repone. */
function partir(titulo: HTMLElement): HTMLElement[] {
  const rango = document.createRange();
  const antes = Array.from(titulo.textContent.matchAll(/\S/gu), ({ index, 0: letra }) => {
    rango.setStart(titulo.firstChild!, index);
    rango.setEnd(titulo.firstChild!, index + letra.length);
    return rango.getBoundingClientRect().left;
  });
  const letras = SplitText.create(titulo, { type: 'words,chars', charsClass: 'letra' })
    .chars as HTMLElement[];
  const despues = letras.map((letra) => letra.getBoundingClientRect().left);
  const cuerpo = parseFloat(getComputedStyle(titulo).fontSize);
  letras.forEach((letra, i) => {
    const avance = antes[i]! - antes[i - 1]!;
    const partido = despues[i]! - despues[i - 1]!;
    // Si alguno es negativo ahí empieza un renglón, y la primera letra ya está en su sitio.
    if (avance > 0 && partido > 0) letra.style.marginLeft = `${(avance - partido) / cuerpo}em`;
  });
  return letras;
}

/** El texto llega completo del servidor; aquí solo se parte en letras para que el agua lo mueva. */
export function Titulo({ como: Etiqueta = 'h2', className, children }: Props) {
  const ref = useRef<HTMLHeadingElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
      const titulo = ref.current!;
      const yaSeLee = titulo.getBoundingClientRect().top < innerHeight;
      const letras = partir(titulo);
      if (yaSeLee) {
        // Le pasa una ola por debajo. Empieza en su sitio: esconderlo o moverlo de golpe parpadearía.
        gsap.to(letras, {
          keyframes: { yPercent: [0, -14, 5, 0], rotation: [0, -4, 2, 0], easeEach: 'sine.inOut' },
          duration: 1.5,
          stagger: { amount: 0.6 },
        });
      } else {
        // Llega desde abajo y se asienta, cada letra a su altura, como con corriente.
        gsap.from(letras, {
          yPercent: (i) => 30 + 20 * Math.sin(i * 0.9),
          rotation: (i) => 6 * Math.sin(i * 0.7),
          opacity: 0,
          duration: 1.1,
          ease: 'power3.out',
          stagger: { amount: 0.45 },
          scrollTrigger: { trigger: titulo, start: 'top 85%', once: true },
        });
      }
    });
  });

  return (
    <Etiqueta ref={ref} className={className}>
      {children}
    </Etiqueta>
  );
}
