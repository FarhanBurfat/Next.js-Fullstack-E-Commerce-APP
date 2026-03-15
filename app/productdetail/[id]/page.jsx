export default async function page({ params }) {
  const { id } = await params;

  const data = await fetch(`https://fakestoreapi.com/products/${id}`);
  const product = await data.json();

  return (
    <div className="min-h-screen">
      <div className="flex items-center justify-center">
        <div
          className="flex cursor-pointer mt-6 bg-white flex-col rounded-[10px] items-center h-[400px] w-[280px] border drop-shadow-2xl"
          key={product.id}
        >
          <img className="mt-8 w-[120px] h-[160px]" src={product.image} />
          <p className="flex text-center text-[14px] mt-8">{product.title}</p>
          <p className="text-[12px] mt-10">Price: {product.price} $ USD </p>
          <button className="mt-8 bg-gray-950 text-white font-bold border drop-shadow-2xl w-[160px] rounded-[10px] cursor-pointer">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
