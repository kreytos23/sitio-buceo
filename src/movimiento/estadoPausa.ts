'use client';

import { useSyncExternalStore } from 'react';

/** Se recuerda mientras dure la pestaña. */
const CLAVE = 'movimiento-pausado';
const oyentes = new Set<() => void>();
let elegido: boolean | undefined;

const leer = () => {
  if (elegido === undefined)
    try {
      elegido = sessionStorage.getItem(CLAVE) === '1';
    } catch {
      // Con el almacenamiento bloqueado vale lo que se elija ahora.
      elegido = false;
    }
  return elegido;
};

export function pausar(valor: boolean) {
  elegido = valor;
  try {
    sessionStorage.setItem(CLAVE, valor ? '1' : '0');
  } catch {
    // Igual se pausa; solo no se recuerda.
  }
  oyentes.forEach((avisar) => avisar());
}

const suscribir = (avisar: () => void) => {
  oyentes.add(avisar);
  return () => oyentes.delete(avisar);
};

/** `null` en el servidor y sin JavaScript. */
export const usePausa = () => useSyncExternalStore<boolean | null>(suscribir, leer, () => null);
