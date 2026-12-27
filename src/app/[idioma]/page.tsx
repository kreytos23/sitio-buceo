export default async function Pagina({ params }: { params: Promise<{ idioma: string }> }) {
  const { idioma } = await params;
  return (
    <main>
      <h1>{idioma === 'en' ? 'Diving in Mexico' : 'Buceo en México'}</h1>
    </main>
  );
}
