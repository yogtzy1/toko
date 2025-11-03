import Header from '../components/Header'
import ProductCard from '../components/ProductCard'

const sampleProducts = [
  { id: 1, title: 'Template Bot Telegram', price: '50.000', desc: 'Script siap pakai, gratis update minor' },
  { id: 2, title: 'Panel Admin (LICENSE)', price: '150.000', desc: 'Panel lengkap + installer' },
  { id: 3, title: 'Custom Script Service', price: 'Negosiasi', desc: 'Jasa kustom sesuai kebutuhan' }
]

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="max-w-5xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-4">Toko Saya — Starter untuk Vercel</h1>
        <p className="mb-6">Template ini responsif, cepat, dan bisa langsung di-deploy ke Vercel.</p>

        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sampleProducts.map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-semibold mb-2">Langkah berikutnya</h2>
          <ul className="list-disc ml-6">
            <li>Tambahkan sistem pembayaran (Stripe, Midtrans, QRIS) via API routes atau webhook.</li>
            <li>Sambungkan database (Supabase, MongoDB Atlas, atau MySQL) untuk simpan produk dan pesanan.</li>
            <li>Buat halaman admin (private) untuk mengelola pesanan dan produk.</li>
            <li>Tambahkan otentikasi (NextAuth atau custom JWT).</li>
          </ul>
        </section>
      </main>
    </div>
  )
}
