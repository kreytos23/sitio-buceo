'use client';

import {
  useActionState,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  useTransition,
  type FormEvent,
  type ReactNode,
} from 'react';
import type { Textos } from '@/contenido/textos';
import { CAMPOS, leerCampos, LIMITES, validarContacto, type Campo } from '@/dominio/contacto';
import { enlaceWhatsApp } from '@/dominio/whatsapp';
import { enviarContacto, type Resultado } from './accion';

type Props = {
  t: Textos['contacto'];
  intereses: { id: string; nombre: string }[];
  telefono: string;
  /** El aviso de privacidad simplificado, antes del botón. */
  children?: ReactNode;
};

const sinSuscripcion = () => () => {};

export function Formulario({ t, intereses, telefono, children }: Props) {
  // Sin JavaScript el resultado llega por aquí, ya escrito en la página.
  const [sinScript, accion] = useActionState(enviarContacto, null);
  const [conScript, setConScript] = useState<Resultado | null>();
  const resultado = conScript === undefined ? sinScript : conScript;
  const [enviando, empezar] = useTransition();
  /** El mensaje como va ahora, si se corrigió después de un fallo. */
  const [corregido, setCorregido] = useState<string>();
  const hidratado = useSyncExternalStore(
    sinSuscripcion,
    () => true,
    () => false,
  );
  const formulario = useRef<HTMLFormElement>(null);
  const respuesta = useRef<HTMLDivElement>(null);
  const montado = useRef(0);

  useEffect(() => {
    montado.current = Date.now();
  }, []);

  useEffect(() => {
    if (!resultado) return;
    if (resultado.estado === 'invalido') {
      const primero = CAMPOS.find((campo) => resultado.errores[campo])!;
      (formulario.current!.elements.namedItem(primero) as HTMLElement).focus();
      return;
    }
    if (resultado.estado === 'enviado') formulario.current?.reset();
    respuesta.current?.focus();
  }, [resultado]);

  // Con JavaScript se envía a mano: así React no vacía el formulario y un fallo de red se atrapa.
  const enviar = (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault();
    const datos = new FormData(evento.currentTarget);
    const valores = leerCampos(datos);
    setCorregido(undefined);
    const revisado = validarContacto(
      valores,
      intereses.map((i) => i.id),
    );
    if (!revisado.ok) return setConScript({ estado: 'invalido', errores: revisado.errores, valores });

    datos.set('demora', String(Date.now() - montado.current));
    setConScript(null);
    empezar(async () => {
      try {
        setConScript(await enviarContacto(null, datos));
      } catch {
        // Sin red, o con una página de una versión anterior: lo escrito sigue ahí.
        setConScript({ estado: 'fallo', valores });
      }
    });
  };

  const errores = resultado?.estado === 'invalido' ? resultado.errores : {};
  const valores = resultado && resultado.estado !== 'enviado' ? resultado.valores : undefined;

  const primerError = CAMPOS.find((campo) => errores[campo]);
  // Sin JavaScript la página vuelve arriba: el foco nativo la baja hasta la respuesta o el primer error.
  const sinEnfocar = !hidratado;

  const error = (campo: Campo) => {
    const codigo = errores[campo];
    if (!codigo) return undefined;
    // El interés no tiene largo posible: sale de una lista.
    if (codigo === 'largo') return t.errores.largo.replace('{n}', String(LIMITES[campo as 'nombre']));
    return t.errores[campo];
  };

  /** Etiqueta encima, el control y su error debajo, enlazados. */
  const campo = (
    nombre: Campo,
    control: (atributos: object) => ReactNode,
    { ayuda }: { ayuda?: string } = {},
  ) => {
    const id = `contacto-${nombre}`;
    const mensaje = error(nombre);
    const descripcion = [ayuda && `${id}-ayuda`, mensaje && `${id}-error`].filter(Boolean).join(' ');
    return (
      <div className="campo">
        <label htmlFor={id}>{t[nombre]}</label>
        {control({
          id,
          name: nombre,
          'aria-invalid': mensaje ? true : undefined,
          'aria-describedby': descripcion || undefined,
          autoFocus: sinEnfocar && primerError === nombre,
        })}
        {ayuda && (
          <p className="ayuda" id={`${id}-ayuda`}>
            {ayuda}
          </p>
        )}
        {mensaje && (
          <p className="error" id={`${id}-error`}>
            {mensaje}
          </p>
        )}
      </div>
    );
  };

  return (
    <form
      ref={formulario}
      className="formulario"
      action={accion}
      onSubmit={enviar}
      // Sin JavaScript queda la validación del navegador; con él, la propia.
      noValidate={hidratado}
    >
      {campo('nombre', (a) => (
        <input {...a} autoComplete="name" required defaultValue={valores?.nombre} />
      ))}
      {campo('correo', (a) => (
        <input
          {...a}
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          defaultValue={valores?.correo}
        />
      ))}
      {campo('telefono', (a) => (
        <input {...a} type="tel" inputMode="tel" autoComplete="tel" defaultValue={valores?.telefono} />
      ))}
      {campo('interes', (a) => (
        <select {...a} defaultValue={valores?.interes || 'nose'}>
          {intereses.map(({ id, nombre }) => (
            <option key={id} value={id}>
              {nombre}
            </option>
          ))}
        </select>
      ))}
      {campo(
        'mensaje',
        (a) => (
          <textarea
            {...a}
            required
            rows={5}
            defaultValue={valores?.mensaje}
            onChange={(e) => setCorregido(e.target.value)}
          />
        ),
        { ayuda: t.ayuda },
      )}
      {/* Trampa: nadie la ve ni llega con el teclado; un programa que rellena todo, sí. */}
      <div hidden>
        <input name="campo_extra" tabIndex={-1} autoComplete="off" />
      </div>
      {children}
      <button type="submit" className="boton boton-secundario" disabled={enviando}>
        {enviando ? t.enviando : t.enviar}
      </button>
      {resultado?.estado === 'enviado' && (
        <div
          key="enviado"
          ref={respuesta}
          role="status"
          tabIndex={-1}
          autoFocus={sinEnfocar}
          className="resultado"
        >
          {t.enviado}
        </div>
      )}
      {resultado?.estado === 'fallo' && (
        <div
          key="fallo"
          ref={respuesta}
          role="alert"
          tabIndex={-1}
          autoFocus={sinEnfocar}
          className="resultado"
        >
          <p>{t.fallo}</p>
          <a
            className="enlace"
            href={enlaceWhatsApp(
              telefono,
              // El servidor recibe los saltos de línea como CRLF.
              (corregido ?? resultado.valores.mensaje).replaceAll('\r\n', '\n'),
            )}
          >
            {t.continuar}
          </a>
        </div>
      )}
    </form>
  );
}
