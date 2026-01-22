import Image from "next/image";
const Trust = () => (
  <div>
    <div className="bg-[#073A56] rounded-[24px] p-6 md:p-10 lg:p-20">
      <h2 className="text-white text-[40px] text-center mb-10">
        Why Travellers Trust
        <strong className="block"> Lebnon Rental</strong>
      </h2>

      <div className="flex flex-col md:flex-row gap-3">
        <div className="card bg-white rounded-[12px] min-h-[161px] p-5 text-center flex-1">
          <i>
            <Image
              className="inline-block"
              src="/satisfied-travelers.svg"
              alt="Icon"
              width={40}
              height={40}
            />
          </i>
          <h3 className="text-[32px] font-bold primary-text-color mt-3 mb-1.5">
            15,000
          </h3>
          <p className="text-base">Satisfied Travelers</p>
        </div>
        <div className="card bg-white rounded-[12px] min-h-[161px] p-5 text-center flex-1">
          <i>
            <Image
              className="inline-block"
              src="/star.svg"
              alt="Icon"
              width={40}
              height={40}
            />
          </i>
          <h3 className="text-[32px] font-bold primary-text-color mt-3 mb-1.5">
            4.9+
          </h3>
          <p className="text-base">Ratings on Google</p>
        </div>
        <div className="card bg-white rounded-[12px] min-h-[161px] p-5 text-center flex-1">
          <i>
            <Image
              className="inline-block"
              src="/listings.svg"
              alt="Icon"
              width={40}
              height={40}
            />
          </i>
          <h3 className="text-[32px] font-bold primary-text-color mt-3 mb-1.5">
            400+
          </h3>
          <p className="text-base">Listings</p>
        </div>
        <div className="card bg-white rounded-[12px] min-h-[161px] p-5 text-center flex-1">
          <i>
            <Image
              className="inline-block"
              src="/years.svg"
              alt="Icon"
              width={40}
              height={40}
            />
          </i>
          <h3 className="text-[32px] font-bold primary-text-color mt-3 mb-1.5">
            4+
          </h3>
          <p className="text-base">Years in Rentals</p>
        </div>
      </div>
    </div>
  </div>
);
export default Trust;
