export default function ProductCard({product}){
  return (
    <div className="bg-white p-4 rounded-lg shadow">
      <h3 className="font-semibold">{product.title}</h3>
      <p className="text-sm text-gray-600">{product.desc}</p>
      <div className="mt-4 flex items-center justify-between">
        <div className="font-bold">Rp {product.price}</div>
        <button className="px-3 py-1 bg-blue-600 text-white rounded">Beli</button>
      </div>
    </div>
  )
}
