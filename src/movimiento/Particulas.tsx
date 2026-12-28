'use client';

import { useEffect, useRef } from 'react';
import { usePausa } from './estadoPausa';

const CANTIDAD = 45;

const sembrar = () =>
  Array.from({ length: CANTIDAD }, () => ({
    x: Math.random(),
    y: Math.random(),
    radio: 0.6 + Math.random() * 1.8,
    fase: Math.random() * Math.PI * 2,
  }));

/**
 * Nieve marina sobre la foto. Se detiene fuera de pantalla para no gastar batería. Con menos movimiento el
 * CSS oculta el lienzo, y oculto nunca entra en pantalla. En pausa se queda quieta donde iba.
 */
export function Particulas() {
  const ref = useRef<HTMLCanvasElement>(null);
  const pausado = usePausa();
  const motas = useRef<ReturnType<typeof sembrar>>(null);
  // Cuánto se han movido: al reanudar siguen desde ahí.
  const reloj = useRef(0);

  useEffect(() => {
    const lienzo = ref.current;
    const pincel = lienzo?.getContext('2d');
    if (!lienzo || !pincel) return;

    const todas = (motas.current ??= sembrar());
    let cuadro = 0;
    let antes: number | undefined;

    const dibujar = () => {
      const { clientWidth: ancho, clientHeight: alto } = lienzo;
      const tiempo = reloj.current;
      pincel.clearRect(0, 0, ancho, alto);
      for (const mota of todas) {
        const x = mota.x * ancho + Math.sin(tiempo / 2600 + mota.fase) * 14;
        const y = ((mota.y + (tiempo / 60000) * mota.radio) % 1) * alto;
        pincel.beginPath();
        pincel.arc(x, y, mota.radio, 0, Math.PI * 2);
        pincel.fill();
      }
    };

    const ajustar = () => {
      const escala = Math.min(devicePixelRatio, 2);
      lienzo.width = lienzo.clientWidth * escala;
      lienzo.height = lienzo.clientHeight * escala;
      pincel.setTransform(escala, 0, 0, escala, 0, 0);
      pincel.fillStyle = 'rgb(242 251 250 / 0.55)';
      // Cambiar de tamaño borra el lienzo.
      dibujar();
    };

    const pintar = (ahora: number) => {
      reloj.current += antes === undefined ? 0 : ahora - antes;
      antes = ahora;
      dibujar();
      cuadro = requestAnimationFrame(pintar);
    };

    const tamano = new ResizeObserver(ajustar);
    const visible = new IntersectionObserver((entradas) => {
      cancelAnimationFrame(cuadro);
      antes = undefined;
      // Pueden llegar varias juntas: vale la última.
      if (!pausado && entradas.at(-1)?.isIntersecting) cuadro = requestAnimationFrame(pintar);
    });
    tamano.observe(lienzo);
    visible.observe(lienzo);

    return () => {
      cancelAnimationFrame(cuadro);
      tamano.disconnect();
      visible.disconnect();
    };
  }, [pausado]);

  return <canvas ref={ref} aria-hidden="true" className="particulas" />;
}
