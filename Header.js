export default function Header(){
  return (
    <header className="bg-white shadow">
      <div className="max-w-5xl mx-auto p-4 flex items-center justify-between">
        <div className="text-xl font-bold">Mas Yog</div>
        <nav className="space-x-4">
          <a className="hover:underline" href="#">Home</a>
          <a className="hover:underline" href="#">Produk</a>
          <a className="hover:underline" href="#">Kontak</a>
        </nav>
      </div>
    </header>
  )
}
