import { useSyncExternalStore } from 'react';

const sinSuscripcion = () => () => {};

/** `false` en el servidor y sin JavaScript: para lo que solo existe donde puede hacer algo. */
export const useConScript = () =>
  useSyncExternalStore(
    sinSuscripcion,
    () => true,
    () => false,
  );
