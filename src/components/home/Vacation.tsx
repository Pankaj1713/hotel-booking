import Image from "next/image";
const vacation = () => (
  <div className="relative">
    <div>
      <Image className="rounded-[12px] w-full h-[565px] object-cover object-center" src="/vacation-bg.png" alt="Icon" width={1280} height={565} />
    </div>
    <div className="absolute top-0 bottom-0 left-0 right-0 p-6 md:p-10 lg:p-16">
      <h2 className="text-[40px] text-white font-semibold max-w-[520px]">Find vacation rentals with all the comfort of home</h2>
      <div className="bg-white rounded-[20px] p-5 mt-12">
        <div className="flex gap-3">
          <div className="card relative overflow-hidden flex-1">
            <div>
              <Image className="w-full h-[201px] object-cover object-center rounded-[12px]" src="/product.png" alt="Icon" width={305} height={520} />
            </div>
            <div className="bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0.4)_100%)] rounded-[12px] absolute top-0 left-0 right-0 bottom-0 z-10">
              <div className="flex items-center gap-2 absolute left-4 bottom-2">
                <div>
                  <h6 className="text-base font-semibold text-white">Pet Friendly</h6>
                </div>
              </div>
            </div>
          </div>
          <div className="card relative overflow-hidden flex-1">
            <div>
              <Image className="w-full h-[201px] object-cover object-center rounded-[12px]" src="/product.png" alt="Icon" width={305} height={520} />
            </div>
            <div className="bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0.4)_100%)] rounded-[12px] absolute top-0 left-0 right-0 bottom-0 z-10">
              <div className="flex items-center gap-2 absolute left-4 bottom-2">
                <div>
                  <h6 className="text-base font-semibold text-white">Pool</h6>
                </div>
              </div>
            </div>
          </div>
          <div className="card relative overflow-hidden flex-1">
            <div>
              <Image className="w-full h-[201px] object-cover object-center rounded-[12px]" src="/product.png" alt="Icon" width={305} height={520} />
            </div>
            <div className="bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0.4)_100%)] rounded-[12px] absolute top-0 left-0 right-0 bottom-0 z-10">
              <div className="flex items-center gap-2 absolute left-4 bottom-2">
                <div>
                  <h6 className="text-base font-semibold text-white">Wifi</h6>
                </div>
              </div>
            </div>
          </div>
          <div className="card relative overflow-hidden flex-1">
            <div>
              <Image className="w-full h-[201px] object-cover object-center rounded-[12px]" src="/product.png" alt="Icon" width={305} height={520} />
            </div>
            <div className="bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0.4)_100%)] rounded-[12px] absolute top-0 left-0 right-0 bottom-0 z-10">
              <div className="flex items-center gap-2 absolute left-4 bottom-2">
                <div>
                  <h6 className="text-base font-semibold text-white">Kitchen</h6>
                </div>
              </div>
            </div>
          </div>
          <div className="card relative overflow-hidden flex-1">
            <div>
              <Image className="w-full h-[201px] object-cover object-center rounded-[12px]" src="/product.png" alt="Icon" width={305} height={520} />
            </div>
            <div className="bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0.4)_100%)] rounded-[12px] absolute top-0 left-0 right-0 bottom-0 z-10">
              <div className="flex items-center gap-2 absolute left-4 bottom-2">
                <div>
                  <h6 className="text-base font-semibold text-white">Car Parking</h6>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

  </div>
);
export default vacation;