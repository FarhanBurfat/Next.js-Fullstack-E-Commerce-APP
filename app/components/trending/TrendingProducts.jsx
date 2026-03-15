import Link from "next/link";

export default async function TrendingProducts() {
  const data = await fetch("https://fakestoreapi.com/products");
  const products = await data.json();

  return (
    <div className="flex w-full bg-black h-screen flex-col items-center justify-center">
      <div className="absolute cursor-pointer ">
        <div className="flex items-center justify-center">
          <h1 className="text-[40px] font-bold text-white">
            Trending Products!
          </h1>
        </div>
        <div className="items-center justify-center flex w-[1000px] h-[300px]">
          <div className="border p-4 justify-center items-center flex bg-gray-950 mt-4 rounded-[10px] w-[800px] overflow-x-scroll">
            <ul className="flex gap-2">
              {products.map((product) => (
                <Link href="/products">
                  <li
                    className="flex bg-white justify-center flex-col rounded-[10px] items-center w-[200px] border drop-shadow-2xl"
                    key={product.id}
                  >
                    <img className="w-[120px] h-[160px]" src={product.image} />
                    <p className="text-[6px]">{product.title}</p>
                    <p className="text-[10px]">Price: {product.price} $ USD </p>
                  </li>
                </Link>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
