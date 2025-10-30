import Image from "next/image";
const shorts = () => (
  <div className="relative">
    <div>
      <h2 className="text-[40px] leading-[1.2] font-semibold mb-6">Explore Shorts of Properties</h2>
    </div>
    <div className="relative">
      <div className="absolute h-[40px] top-0 bottom-0 my-auto z-20 left-0 right-0 mx-[-20px] hidden xl:flex justify-between">
         <button className="w-[40px] h-[40px] rounded-full bg-[#353535] flex justify-center items-center transition-colors duration-300 ease-in-out hover:bg-[#073A56]">
          <Image className="transform rotate-180 mr-1" src="/chevron-arrow-white-right.svg" alt="Icon" width={12} height={7} />
        </button>
        <button className="w-[40px] h-[40px] rounded-full bg-[#353535] flex justify-center items-center transition-colors duration-300 ease-in-out hover:bg-[#073A56]">
          <Image className="ml-1" src="/chevron-arrow-white-right.svg" alt="Icon" width={12} height={7} />
        </button>
      </div>
      <div className="flex flex-col lg:flex-row gap-5">
        <div className="card relative overflow-hidden rounded-[16px] flex-1">
          <div>
            <Image className="w-full h-[520px] object-cover object-center rounded-[16px]" src="/product.png" alt="Icon" width={305} height={520} />
          </div>
          <div className="bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0.4)_100%)] absolute top-0 left-0 right-0 bottom-0 z-10">
            <div className="flex items-center gap-2 absolute left-4 bottom-4">
              <div>
                <Image className="w-[40px] h-[40px] object-cover object-center rounded-full" src="/product.png" alt="Icon" width={40} height={40} />
              </div>
              <div>
                <h6 className="text-base font-semibold text-white">Seaside Serenity Villa</h6>
                <p className="text-sm text-white gap-0.5 flex items-center"><i><Image className="w-[17px] h-[14px]" src="/eye-icon.svg" alt="Icon" width={17} height={14} /></i><span></span> 600 views </p>
              </div>
            </div>
          </div>
        </div>
        <div className="card relative overflow-hidden rounded-[16px] flex-1">
          <div>
            <Image className="w-full h-[520px] object-cover object-center rounded-[16px]" src="/product.png" alt="Icon" width={305} height={520} />
          </div>
          <div className="bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0.4)_100%)] absolute top-0 left-0 right-0 bottom-0 z-10">
            <div className="flex items-center gap-2 absolute left-4 bottom-4">
              <div>
                <Image className="w-[40px] h-[40px] object-cover object-center rounded-full" src="/product.png" alt="Icon" width={40} height={40} />
              </div>
              <div>
                <h6 className="text-base font-semibold text-white">Seaside Serenity Villa</h6>
                <p className="text-sm text-white gap-0.5 flex items-center"><i><Image className="w-[17px] h-[14px]" src="/eye-icon.svg" alt="Icon" width={17} height={14} /></i><span></span> 600 views </p>
              </div>
            </div>
          </div>
        </div>
        <div className="card relative overflow-hidden rounded-[16px] flex-1">
          <div>
            <Image className="w-full h-[520px] object-cover object-center rounded-[16px]" src="/product.png" alt="Icon" width={305} height={520} />
          </div>
          <div className="bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0.4)_100%)] absolute top-0 left-0 right-0 bottom-0 z-10">
            <div className="flex items-center gap-2 absolute left-4 bottom-4">
              <div>
                <Image className="w-[40px] h-[40px] object-cover object-center rounded-full" src="/product.png" alt="Icon" width={40} height={40} />
              </div>
              <div>
                <h6 className="text-base font-semibold text-white">Seaside Serenity Villa</h6>
                <p className="text-sm text-white gap-0.5 flex items-center"><i><Image className="w-[17px] h-[14px]" src="/eye-icon.svg" alt="Icon" width={17} height={14} /></i><span></span> 600 views </p>
              </div>
            </div>
          </div>
        </div>
        <div className="card relative overflow-hidden rounded-[16px] flex-1">
          <div>
            <Image className="w-full h-[520px] object-cover object-center rounded-[16px]" src="/product.png" alt="Icon" width={305} height={520} />
          </div>
          <div className="bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0.4)_100%)] absolute top-0 left-0 right-0 bottom-0 z-10">
            <div className="flex items-center gap-2 absolute left-4 bottom-4">
              <div>
                <Image className="w-[40px] h-[40px] object-cover object-center rounded-full" src="/product.png" alt="Icon" width={40} height={40} />
              </div>
              <div>
                <h6 className="text-base font-semibold text-white">Seaside Serenity Villa</h6>
                <p className="text-sm text-white gap-0.5 flex items-center"><i><Image className="w-[17px] h-[14px]" src="/eye-icon.svg" alt="Icon" width={17} height={14} /></i><span></span> 600 views </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);
export default shorts;