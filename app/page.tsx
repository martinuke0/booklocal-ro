import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen">
      <header className="bg-white shadow-sm">
        <div className="max-w-5xl mx-auto px-4 py-6 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-700">BookLocal RO</h1>
          <Link href="/demo" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
            Vezi demo
          </Link>
        </div>
      </header>

      <section className="max-w-5xl mx-auto px-4 py-16 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Rezervări online simple pentru afacerea ta
        </h2>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Oprește apelurile pierdute. Clienții tăi rezervă singuri, tu te concentrezi pe muncă. 
          Perfect pentru saloane, clinici, meșteri, restaurante din România.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/demo" className="bg-blue-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-blue-700">
            Încearcă demo-ul
          </Link>
          <a href="#how" className="border border-blue-600 text-blue-600 px-8 py-4 rounded-xl text-lg font-semibold">
            Cum funcționează
          </a>
        </div>
      </section>

      <section id="how" className="bg-white py-16">
        <div className="max-w-5xl mx-auto px-4 grid md:grid-cols-3 gap-8">
          <div className="text-center p-6">
            <div className="text-4xl mb-4">1</div>
            <h3 className="text-xl font-semibold mb-2">Creează pagina ta</h3>
            <p className="text-gray-600">Adaugă serviciile și programul în 5 minute.</p>
          </div>
          <div className="text-center p-6">
            <div className="text-4xl mb-4">2</div>
            <h3 className="text-xl font-semibold mb-2">Trimite link-ul</h3>
            <p className="text-gray-600">Clienții rezervă din telefon, fără apeluri.</p>
          </div>
          <div className="text-center p-6">
            <div className="text-4xl mb-4">3</div>
            <h3 className="text-xl font-semibold mb-2">Primești rezervările</h3>
            <p className="text-gray-600">Notificări instant. Mai puține no-show-uri.</p>
          </div>
        </div>
      </section>

      <footer className="bg-gray-900 text-white py-8 text-center">
        <p>BookLocal RO – Soluție practică pentru IMM-uri. Demand > Supply în digitalizare.</p>
      </footer>
    </main>
  );
}
