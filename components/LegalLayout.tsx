export default function LegalLayout({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <section className="bg-gradient-to-b from-brand-dark to-brand-blue py-10 text-white">
        <div className="mx-auto max-w-3xl px-4">
          <h1 className="font-display text-2xl font-semibold sm:text-3xl">{title}</h1>
        </div>
      </section>
      <article className="prose-legal mx-auto max-w-3xl space-y-4 px-4 py-12 text-gray-700 [&_h2]:mt-6 [&_h2]:font-display [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-brand-blue">
        {children}
      </article>
    </>
  );
}
