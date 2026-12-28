import * as contenido from '@/contenido';
import { erroresDeLanzamiento, esPublico } from '@/dominio/lanzamiento';

if (esPublico()) {
  const errores = erroresDeLanzamiento(contenido, process.env.SITIO_FECHA_PRUEBA);
  if (errores.length > 0) {
    console.error(`No se puede lanzar. Falta confirmar:\n${errores.map((e) => `  - ${e}`).join('\n')}`);
    process.exit(1);
  }
}
