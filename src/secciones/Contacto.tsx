import { Formulario } from '@/contacto/Formulario';
import { INTERESES } from '@/contacto/intereses';
import { marca } from '@/contenido';
import type { Textos } from '@/contenido/textos';
import { enlaceWhatsApp } from '@/dominio/whatsapp';
import { Titulo } from '@/movimiento/Titulo';
import { Estrato } from './Estrato';

/** De vuelta en la superficie: WhatsApp es el camino directo; el formulario, el segundo. */
export function Contacto({ t }: { t: Textos }) {
  return (
    <Estrato id="contacto" className="contacto">
      <div className="contenedor contacto-rejilla">
        <div className="contacto-directo">
          <Titulo className="titulo titulo-seccion">{t.contacto.titulo}</Titulo>
          <p className="entrada">{t.contacto.texto}</p>
          <a className="boton boton-grande" href={enlaceWhatsApp(marca.telefono.valor, t.general.mensaje)}>
            {t.comun.whatsapp}
          </a>
        </div>
        <Formulario
          t={t.contacto}
          intereses={INTERESES.map((id) => ({
            id,
            nombre: id === 'nose' ? t.contacto.nose : t.experiencias.lista[id].nombre,
          }))}
          telefono={marca.telefono.valor}
        />
      </div>
    </Estrato>
  );
}
