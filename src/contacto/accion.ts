'use server';

import { CAMPOS, validarContacto, type Datos, type Errores } from '@/dominio/contacto';
import { enviarCorreo } from './correo';
import { INTERESES } from './intereses';

/** Lo escrito vuelve en los errores: sin JavaScript es la única forma de no perderlo. */
export type Resultado =
  | { estado: 'invalido'; errores: Errores; valores: Datos }
  | { estado: 'fallo'; valores: Datos }
  | { estado: 'enviado' };

/** Nadie llena el formulario en menos. */
const DEMORA_MINIMA = 3000;

export async function enviarContacto(_previo: Resultado | null, formulario: FormData): Promise<Resultado> {
  const valores = Object.fromEntries(
    CAMPOS.map((campo) => [campo, String(formulario.get(campo) ?? '')]),
  ) as Datos;
  const revisado = validarContacto(valores, INTERESES);
  if (!revisado.ok) return { estado: 'invalido', errores: revisado.errores, valores };

  // La demora la mide el navegador. Sin JavaScript no viene: la página es estática y no hay desde
  // cuándo contar, así que su falta no cierra la puerta.
  const demora = formulario.get('demora');
  const sospechoso =
    Boolean(formulario.get('campo_extra')) || (demora !== null && !(Number(demora || NaN) >= DEMORA_MINIMA));
  // Lo sospechoso se responde como un fallo, nunca como un «enviado» falso.
  if (sospechoso || !(await enviarCorreo(revisado.datos))) return { estado: 'fallo', valores };
  return { estado: 'enviado' };
}
