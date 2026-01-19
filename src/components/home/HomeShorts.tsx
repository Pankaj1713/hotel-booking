import Image from "next/image";

const SHORTS_DATA = [
  {
    id: 1,
    title: "Seaside Serenity Villa",
    views: 600,
    image: "/product.png",
    authorImage: "/product.png",
  },
  {
    id: 2,
    title: "Mountain Escape Chalet",
    views: 420,
    image: "/product.png",
    authorImage: "/product.png",
  },
  {
    id: 3,
    title: "Luxury City Apartment",
    views: 980,
    image: "/product.png",
    authorImage: "/product.png",
  },
  {
    id: 4,
    title: "Tropical Beach House",
    views: 750,
    image: "/product.png",
    authorImage: "/product.png",
  },
];

const HomeShorts = () => {
  return (
    <div className="relative">
      {/* Title */}
      <h2 className="text-[40px] leading-[1.2] font-semibold mb-6">
        Explore Shorts of Properties
      </h2>

      <div className="relative">
        {/* Desktop Arrows */}
        <div className="absolute h-[40px] top-0 bottom-0 my-auto z-20 left-0 right-0 mx-[-20px] hidden xl:flex justify-between">
          <button className="w-[40px] h-[40px] rounded-full bg-[#353535] flex justify-center items-center hover:bg-[#073A56] transition">
            <Image
              className="rotate-180"
              src="/chevron-arrow-white-right.svg"
              alt="Prev"
              width={12}
              height={7}
            />
          </button>
          <button className="w-[40px] h-[40px] rounded-full bg-[#353535] flex justify-center items-center hover:bg-[#073A56] transition">
            <Image
              src="/chevron-arrow-white-right.svg"
              alt="Next"
              width={12}
              height={7}
            />
          </button>
        </div>

        {/* Shorts Grid */}
        <div className="flex flex-col lg:flex-row gap-5">
          {SHORTS_DATA.map((item) => (
            <div
              key={item.id}
              className="relative overflow-hidden rounded-[16px] h-[300px] md:h-[300px] md:flex-1"
            >
              {/* Background Image */}
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover"
                priority={item.id === 1}
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent z-10">
                <div className="flex items-center gap-2 absolute left-4 bottom-4">
                  <Image
                    src={item.authorImage}
                    alt="Author"
                    width={40}
                    height={40}
                    className="rounded-full object-cover"
                  />
                  <div>
                    <h6 className="text-sm sm:text-base font-semibold text-white">
                      {item.title}
                    </h6>
                    <p className="text-xs sm:text-sm text-white flex items-center gap-1">
                      <Image
                        src="/eye-icon.svg"
                        alt=""
                        width={17}
                        height={14}
                      />
                      {item.views} views
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomeShorts;
