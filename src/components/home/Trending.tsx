
import Image from 'next/image';
const trending = () => (
  <div className="relative">
    <div>
      <h2 className="text-[40px] leading-[1.2] font-semibold mb-6">Trending Destinations</h2>
    </div>

    <div className="flex flex-col md:flex-row gap-5">
      <div className="flex-1">
        <div className="card">
          <div>
            <Image className="rounded-[16px] w-full h-[513px] object-cover object-center" src="/product.png" alt="Icon" width={631} height={513} />
          </div>
          <h4 className="text-[24px] font-semibold mt-3">Beirut</h4>
        </div>
      </div>
      <div className="flex-1">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-5">
          <div className="card">
            <div>
              <Image className="rounded-[16px] w-full h-[228px] object-cover object-center" src="/product.png" alt="Icon" width={304} height={228} />
            </div>
            <h4 className="text-[24px] font-semibold mt-3">Aley</h4>
          </div>
          <div className="card ">
            <div>
              <Image className="rounded-[16px] w-full h-[228px] object-cover object-center" src="/product.png" alt="Icon" width={304} height={228} />
            </div>
            <h4 className="text-[24px] font-semibold mt-3">Byblos</h4>
          </div>
          <div className="card">
            <div>
              <Image className="rounded-[16px] w-full h-[228px] object-cover object-center" src="/product.png" alt="Icon" width={304} height={228} />
            </div>
            <h4 className="text-[24px] font-semibold mt-3">Baalbek</h4>
          </div>
          <div className="card">
            <div>
              <Image className="rounded-[16px] w-full h-[228px] object-cover object-center" src="/product.png" alt="Icon" width={304} height={228} />
            </div>
            <h4 className="text-[24px] font-semibold mt-3">Baalbek</h4>
          </div>
        </div>
      </div>
    </div>

    <div className="relative">
      <div className="absolute h-[20px] top-0 bottom-0 my-auto z-20 left-0 right-0 mx-[-10px] hidden xl:flex justify-between">
        <button className="w-[20px] h-[20px] rounded-full bg-[#353535] flex justify-center items-center transition-colors duration-300 ease-in-out hover:bg-[#073A56]">
          <Image className="transform rotate-180 mr-1" src="/chevron-arrow-white-right.svg" alt="Icon" width={6} height={3} />
        </button>
        <button className="w-[20px] h-[20px] rounded-full bg-[#353535] flex justify-center items-center transition-colors duration-300 ease-in-out hover:bg-[#073A56]">
          <Image className="ml-1" src="/chevron-arrow-white-right.svg" alt="Icon" width={6} height={3} />
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-6 gap-5 mt-6">
        <div className="card">
          <div>
            <Image className="rounded-[16px] w-full h-[197px] object-cover object-center" src="/product.png" alt="Icon" width={304} height={228} />
          </div>
          <h4 className="text-[20px] font-semibold mt-3">Beirut</h4>
        </div>
        <div className="card">
          <div>
            <Image className="rounded-[16px] w-full h-[197px] object-cover object-center" src="/product.png" alt="Icon" width={304} height={228} />
          </div>
          <h4 className="text-[20px] font-semibold mt-3">Tripoli</h4>
        </div>
        <div className="card">
          <div>
            <Image className="rounded-[16px] w-full h-[197px] object-cover object-center" src="/product.png" alt="Icon" width={304} height={228} />
          </div>
          <h4 className="text-[20px] font-semibold mt-3">Sidon</h4>
        </div>
        <div className="card">
          <div>
            <Image className="rounded-[16px] w-full h-[197px] object-cover object-center" src="/product.png" alt="Icon" width={304} height={228} />
          </div>
          <h4 className="text-[20px] font-semibold mt-3">Tyre</h4>
        </div>
        <div className="card">
          <div>
            <Image className="rounded-[16px] w-full h-[197px] object-cover object-center" src="/product.png" alt="Icon" width={304} height={228} />
          </div>
          <h4 className="text-[20px] font-semibold mt-3">Baalbek</h4>
        </div>
        <div className="card">
          <div>
            <Image className="rounded-[16px] w-full h-[197px] object-cover object-center" src="/product.png" alt="Icon" width={304} height={228} />
          </div>
          <h4 className="text-[20px] font-semibold mt-3">Byblos</h4>
        </div>
      </div>
    </div>


  </div>
);
export default trending;