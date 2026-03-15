import Link from "next/link";

export default async function Products() {
  const data = await fetch("https://fakestoreapi.com/products");
  const products = await data.json();
  //   console.log("Producs:", products);

  return (
    <div className="flex min-h-screen  justify-center flex-col flex-wrap w-full">
      <div className="border min-h-screen justify-center items-center flex flex-col bg-gray-950 flex-wrap">
        <ul className="flex gap-2 flex-wrap mt-6 cursor-pointer">
          {products.map((product) => (
            <Link href={`productdetail/${product.id}`}>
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
  );
}
