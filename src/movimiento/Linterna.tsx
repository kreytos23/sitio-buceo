'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import Image from 'next/image';
import { useRef } from 'react';

gsap.registerPlugin(useGSAP);

const QUIETO = '(prefers-reduced-motion: no-preference)';
const CURSOR = '(hover: hover) and (pointer: fine)';

type Props = { src: string; ancho: number; alto: number; alt: string; medidas: string };

/**
 * La foto, azul como se ve en lo hondo, y encima la misma a color. El CSS decide cuánta se ve según `data-luz`:
 * sin ese atributo (sin JavaScript o con menos movimiento), toda.
 */
export function Linterna({ src, ancho, alto, alt, medidas }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const foto = ref.current!;
    const haz = foto.querySelector<HTMLElement>('.luz')!;
    const imagen = haz.querySelector('img')!;
    const medios = gsap.matchMedia();

    medios.add({ cursor: `${QUIETO} and ${CURSOR}`, dedo: `${QUIETO} and (not (${CURSOR}))` }, (contexto) => {
      const { cursor } = contexto.conditions!;
      foto.dataset.luz = cursor ? 'haz' : 'toque';
      if (!cursor) return () => delete foto.dataset.luz;

      // El haz se mueve y la imagen de dentro lo contrario: así se queda en su sitio.
      const mover = [haz, imagen].flatMap((nodo, i) =>
        (['x', 'y'] as const).map((eje) => {
          const ir = gsap.quickTo(nodo, eje, { duration: 0.25, ease: 'power3' });
          return { eje, signo: i ? -1 : 1, ir };
        }),
      );
      const apuntar = ({ clientX, clientY }: PointerEvent, deGolpe = false) => {
        const caja = foto.getBoundingClientRect();
        const radio = haz.offsetWidth / 2;
        const punto = { x: clientX - caja.left - radio, y: clientY - caja.top - radio };
        // Al entrar aparece donde está el puntero, sin venir desde donde se quedó.
        for (const { eje, signo, ir } of mover) {
          const valor = punto[eje] * signo;
          ir(valor, deGolpe ? valor : undefined);
        }
      };
      const alEntrar = (e: PointerEvent) => {
        apuntar(e, true);
        foto.dataset.encendida = '';
        foto.addEventListener('pointermove', apuntar);
      };
      const alSalir = () => {
        delete foto.dataset.encendida;
        foto.removeEventListener('pointermove', apuntar);
      };
      foto.addEventListener('pointerenter', alEntrar);
      foto.addEventListener('pointerleave', alSalir);
      return () => {
        alSalir();
        foto.removeEventListener('pointerenter', alEntrar);
        foto.removeEventListener('pointerleave', alSalir);
        gsap.set([haz, imagen], { clearProps: 'transform' });
        delete foto.dataset.luz;
      };
    });
  });

  const comun = { src, width: ancho, height: alto, sizes: medidas };
  return (
    // Con `tabIndex` un toque le da foco, y con foco recupera el color.
    <div ref={ref} className="linterna" tabIndex={-1}>
      <Image {...comun} alt="" aria-hidden="true" className="apagada" />
      <div className="luz">
        <Image {...comun} alt={alt} />
      </div>
    </div>
  );
}
