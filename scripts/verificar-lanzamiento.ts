import * as contenido from '@/contenido';
import { erroresDeLanzamiento } from '@/dominio/lanzamiento';

// Sin SITIO_PUBLICO=si el sitio lleva noindex y puede tener datos de ejemplo.
if (process.env.SITIO_PUBLICO === 'si') {
  const errores = erroresDeLanzamiento(contenido, process.env.SITIO_FECHA_PRUEBA);
  if (errores.length > 0) {
    console.error(`No se puede lanzar. Falta confirmar:\n${errores.map((e) => `  - ${e}`).join('\n')}`);
    process.exit(1);
  }
}
