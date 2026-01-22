import Image from "next/image";
const Matrix = () => (
  <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
    <div className="text-center">
      <div className="flex justify-center">
        <Image
          src="/vro-icon.svg"
          alt="Hero Banner"
          width={40}
          height={38}
          className="w-[40px] h-[38px]"
        />
      </div>
      <h2 className="text-[32px] font-bold text-[#073A56] mt-4">16M+</h2>
      <p className="mt-2">Vacation Rentals Online</p>
    </div>
    <div className="text-center">
      <div className="flex justify-center">
        <Image
          src="/mwu-icon.svg"
          alt="Hero Banner"
          width={40}
          height={34}
          className="w-[40px] h-[34px]"
        />
      </div>
      <h2 className="text-[32px] font-bold text-[#073A56] mt-4">30M+</h2>
      <p className="mt-2">Monthly Website Users</p>
    </div>
    <div className="text-center">
      <div className="flex justify-center">
        <Image
          src="/lo-icon.svg"
          alt="Hero Banner"
          width={40}
          height={40}
          className="w-[40px] h-[40px]"
        />
      </div>
      <h2 className="text-[32px] font-bold text-[#073A56] mt-4">23</h2>
      <p className="mt-2">Local Offices</p>
    </div>
    <div className="text-center">
      <div className="flex justify-center">
        <Image
          src="/mb-icon.svg"
          alt="Hero Banner"
          width={26}
          height={35}
          className="w-[26px] h-[35px]"
        />
      </div>
      <h2 className="text-[32px] font-bold text-[#073A56] mt-4">100,000+</h2>
      <p className="mt-2">Monthly Bookings</p>
    </div>
  </div>
);
export default Matrix;
