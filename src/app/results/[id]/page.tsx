type ResultPageProps = {
  params: {
    id: string;
  };
};

export default function ResultPage({ params }: ResultPageProps) {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-10 text-white">
      <section className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-bold">Rant Result</h1>
        <p className="mt-3 text-slate-300">
          Viewing saved entry: {params.id}
        </p>
      </section>
    </main>
  );
}
