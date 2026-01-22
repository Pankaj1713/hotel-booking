import Image from "next/image";
const HostingSteps = () => (
  <div>
    <div>
      <h2 className="text-[40px] leading-[1.2] mb-10 text-center">
        Hosting in <strong className="primary-text-color">3 steps</strong>
      </h2>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-3  gap-5">
      <div className="border border-color rounded-[16px] p-[32px]">
        <div className="bg-[#073A56] w-[60px] h-[60px] rounded-full bg-[url('/ca-white-icon.svg')] bg-center bg-no-repeat bg-size-[24px]"></div>
        <h4 className="text-[24px] font-semibold mt-6">Create Account</h4>
        <p className="mt-4 light-text-color text-sm leading-5">
          Nunc tempus vulputate fringilla. Aenean quis felis quis nulla aliquet
          dapibus iaculis nec lorem. Nullam vel est non purus aliquam pretium
          eget sit amet nulla.
        </p>
        <div className="mt-4">
          <a
            className="flex font-semibold text-[#073A56] hover:underline gap-2"
            href="javascript://"
          >
            Learn more{" "}
            <Image
              src="/arrow-right-icon2.svg"
              alt="Icon"
              width={13}
              height={12}
            />
          </a>
        </div>
      </div>
      <div className="border border-color rounded-[16px] p-[32px] bg-[#073A56]">
        <div className=" bg-white w-[60px] h-[60px] rounded-full bg-[url('/cl-blue-icon.svg')] bg-center bg-no-repeat bg-size-[24px]"></div>
        <h4 className="text-[24px] text-white font-semibold mt-6">
          Create Listing
        </h4>
        <p className="mt-4 text-white text-sm leading-5">
          Nunc tempus vulputate fringilla. Aenean quis felis quis nulla aliquet
          dapibus iaculis nec lorem. Nullam vel est non purus aliquam pretium
          eget sit amet nulla.
        </p>
        <div className="mt-4">
          <a
            className="flex font-semibold !text-white hover:underline gap-2"
            href="javascript://"
          >
            Learn more{" "}
            <Image
              src="/arrow-right-white-icon.svg"
              alt="Icon"
              width={13}
              height={12}
            />
          </a>
        </div>
      </div>
      <div className="border border-color rounded-[16px] p-[32px]">
        <div className="bg-[#073A56] w-[60px] h-[60px] rounded-full bg-[url('/se-white-icon.svg')] bg-center bg-no-repeat bg-size-[24px]"></div>
        <h4 className="text-[24px] font-semibold mt-6">Start Earning</h4>
        <p className="mt-4 light-text-color text-sm leading-5">
          Nunc tempus vulputate fringilla. Aenean quis felis quis nulla aliquet
          dapibus iaculis nec lorem. Nullam vel est non purus aliquam pretium
          eget sit amet nulla.
        </p>
        <div className="mt-4">
          <a
            className="flex font-semibold text-[#073A56] hover:underline gap-2"
            href="javascript://"
          >
            Learn more{" "}
            <Image
              src="/arrow-right-icon2.svg"
              alt="Icon"
              width={13}
              height={12}
            />
          </a>
        </div>
      </div>
    </div>
  </div>
);
export default HostingSteps;
