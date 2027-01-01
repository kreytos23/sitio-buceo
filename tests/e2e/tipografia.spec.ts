import { expect, test } from '@playwright/test';

const PAGINAS = [
  '/es',
  '/en',
  '/es/actividades/ballenas',
  '/es/expediciones/ballenas-baja',
  '/es/noticias',
  '/es/privacidad',
];

for (const ruta of PAGINAS)
  for (const ancho of [320, 1280])
    test(`${ruta}: títulos con serif y todo lo chico con letra limpia (${ancho} px)`, async ({ page }) => {
      await page.setViewportSize({ width: ancho, height: 800 });
      await page.goto(ruta);
      const letras = await page.evaluate(async () => {
        await document.fonts.ready;
        const nodos = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        const vistas = [];
        while (nodos.nextNode()) {
          const texto = nodos.currentNode.textContent!.trim();
          const padre = nodos.currentNode.parentElement!;
          if (!texto || !padre.checkVisibility() || padre.closest('script, style')) continue;
          const { fontFamily, fontSize, fontWeight } = getComputedStyle(padre);
          vistas.push({
            texto: texto.slice(0, 40),
            // next/font renombra la familia, pero conserva su nombre.
            serif: /cormorant/i.test(fontFamily.split(',')[0]!),
            limpia: /mulish/i.test(fontFamily.split(',')[0]!),
            titulo: !!padre.closest('h1, .titulo-seccion'),
            px: parseFloat(fontSize),
            peso: Number(fontWeight),
          });
        }
        return {
          vistas,
          cargadas: [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family),
        };
      });
      const { vistas, cargadas } = letras;
      expect(cargadas.some((f) => /cormorant/i.test(f))).toBe(true);
      expect(cargadas.some((f) => /mulish/i.test(f))).toBe(true);
      expect(vistas.filter((v) => !v.serif && !v.limpia)).toEqual([]);
      expect(vistas.filter((v) => v.titulo && !v.serif)).toEqual([]);
      // Los trazos de la serif se pierden en chico.
      expect(vistas.filter((v) => v.serif && v.px < 24)).toEqual([]);
      // Delgada, pero nunca tanto que un texto chico no se lea sobre lo hondo.
      expect(vistas.filter((v) => v.px < 18 && v.peso < 400)).toEqual([]);
    });

// La misma letra mide un poco más en Linux que en Windows: lo que cabe justo en un equipo se sale en otro.
for (const ancho of [320, 768])
  test(`con la letra al doble queda margen para otro sistema (${ancho} px)`, async ({ page }) => {
    await page.setViewportSize({ width: ancho, height: 800 });
    for (const ruta of PAGINAS) {
      await page.goto(ruta);
      await page.addStyleTag({
        content: 'html { font-size: 32px } body * { letter-spacing: 0.5px !important }',
      });
      expect(await page.evaluate(() => document.documentElement.scrollWidth), ruta).toBeLessThanOrEqual(
        ancho,
      );
    }
  });
