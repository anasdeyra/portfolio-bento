import Image from "next/image";

export default function Home() {
  return (
    <div className="grid md:auto-rows-[16rem] grid-cols-1 md:grid-cols-3 gap-4 mx-auto overflow-hidden">
      <div className="col-span-2 row-span-2 bg-white rounded-3xl p-6 flex flex-col items-start">
        <h2 className="text-8xl text-background font-black font-clash">
          Crafting <br />
          Digital
          <br />
          <span className="text-transparent bg-gradient-to-r from-complimentary1 to-complimentary2 bg-clip-text">
            Experiences
          </span>
        </h2>
        <p className="text-background font-bold text-2xl mt-4">
          Innovative Solutions Tailored to Your Needs.
        </p>
        <a
          className="text-xl bg-background font-bold px-12 py-4 rounded-full mt-auto"
          href="/"
        >
          Explore My Work
        </a>
      </div>
      <div className="col-span-1 row-span-2 rounded-3xl relative overflow-hidden bg-[url('/model.png')] bg-cover p-6 font-bold flex flex-col">
        <h1 className="text-6xl mt-auto">Anas Deyra</h1>
        <h2 className="text-3xl">Web developer</h2>
      </div>
      <div className="col-span-2 bg-complimentary2 rounded-3xl"></div>
      <div className="col-span-1 bg-white rounded-3xl p-6 text-background font-bold">
        <div className="flex items-center">
          <p className="text-6xl">5.00</p>
          <div className="mr-auto ml-4 text-neutral-500">
            <p>⭐⭐⭐⭐⭐</p>
            <p className="text-xs mt-[2px]">based on upwork reviews</p>
          </div>
          <Image
            alt="upwork"
            src={"/upwork logo black.png"}
            width={56}
            height={56}
          />
        </div>
      </div>
    </div>
  );
}
