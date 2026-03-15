export default function Footer() {
  return (
    <div className="flex flex-col justify-around items-center h-[40px] sm:h-[60px] drop-shadow-amber-400 w-full bg-gray-950">
      <div className="flex border-white hover:border-t-4 cursor-pointer gap-8 justify-center items-center">
        <h1 className="text-[16px] text-white">Home</h1>
        <h1 className="text-[16px] text-white">Products</h1>
        <h1 className="text-[16px] text-white">Services</h1>
        <h1 className="text-[16px] text-white">Contacts</h1>
      </div>
      <div>
        <p className="text-white text-[12px] font-bold">
          Developer Farhan All Rights Reserved &copy;
        </p>
      </div>
    </div>
  );
}
