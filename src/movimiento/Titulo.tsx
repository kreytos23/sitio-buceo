'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useRef } from 'react';

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

type Props = { como?: 'h1' | 'h2'; className?: string; children: string };

/** El traductor del navegador envuelve el texto en etiquetas: ese título ya no se parte, solo se muestra. */
const esTextoSolo = ({ childNodes: [unico, ...otros] }: Node) => unico instanceof Text && otros.length === 0;

/** Separar las letras apaga el kerning («Va» se abre y el título se ensancha): se mide antes y se repone. */
function partir(titulo: HTMLElement): SplitText {
  const rango = document.createRange();
  const antes = Array.from(titulo.textContent.matchAll(/\S/gu), ({ index, 0: letra }) => {
    rango.setStart(titulo.firstChild!, index);
    rango.setEnd(titulo.firstChild!, index + letra.length);
    return rango.getBoundingClientRect().left;
  });
  const partido = SplitText.create(titulo, { type: 'words,chars', charsClass: 'letra' });
  const letras = partido.chars as HTMLElement[];
  const despues = letras.map((letra) => letra.getBoundingClientRect().left);
  const cuerpo = parseFloat(getComputedStyle(titulo).fontSize);
  letras.forEach((letra, i) => {
    const avance = antes[i]! - antes[i - 1]!;
    const suelta = despues[i]! - despues[i - 1]!;
    // Si alguno es negativo ahí empieza un renglón, y la primera letra ya está en su sitio.
    if (avance > 0 && suelta > 0) letra.style.marginLeft = `${(avance - suelta) / cuerpo}em`;
  });
  return partido;
}

/**
 * El texto llega completo del servidor. Solo se parte en letras mientras el agua lo mueve: después vuelve a
 * ser texto normal, que se puede buscar y traducir.
 */
export function Titulo({ como: Etiqueta = 'h2', className, children }: Props) {
  const ref = useRef<HTMLHeadingElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', (_, contextSafe) => {
      const titulo = ref.current!;
      let vigente = true;

      if (titulo.getBoundingClientRect().top < innerHeight) {
        // Ya se está leyendo: le pasa una ola por debajo. Empieza en su sitio para no parpadear.
        const mecer = contextSafe!(() => {
          if (!vigente || !esTextoSolo(titulo)) return;
          const partido = partir(titulo);
          gsap.to(partido.chars, {
            keyframes: { yPercent: [0, -14, 5, 0], rotation: [0, -4, 2, 0], easeEach: 'sine.inOut' },
            duration: 1.5,
            stagger: { amount: 0.6 },
            onComplete: () => partido.revert(),
          });
        });
        // Si la letra llegara con el título ya partido, cada pieza saltaría por su cuenta.
        void document.fonts.ready.then(() => mecer());
        return () => {
          vigente = false;
        };
      }

      // Aún no se ve: espera entero y, al llegar, sube y se asienta cada letra a su altura, como con corriente.
      gsap.set(titulo, { opacity: 0 });
      const asentar = contextSafe!(() => {
        // Primero se ve: si algo falla al partirlo, el título no se queda oculto.
        gsap.set(titulo, { opacity: 1 });
        if (!esTextoSolo(titulo)) return;
        const partido = partir(titulo);
        gsap.from(partido.chars, {
          yPercent: (i) => 30 + 20 * Math.sin(i * 0.9),
          rotation: (i) => 6 * Math.sin(i * 0.7),
          opacity: 0,
          duration: 1.1,
          ease: 'power3.out',
          stagger: { amount: 0.45 },
          onComplete: () => partido.revert(),
        });
      });
      ScrollTrigger.create({
        trigger: titulo,
        start: 'top 85%',
        once: true,
        onEnter: () => asentar(),
      });
    });
  });

  return (
    <Etiqueta ref={ref} className={className}>
      {children}
    </Etiqueta>
  );
}
