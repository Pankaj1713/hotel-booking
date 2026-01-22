import Image from "next/image";

const HomeSerenity = () => (
  <div>
    <div className="max-w-[404px] mx-auto">
      <h2 className="text-[28px] sm:text-[34px] lg:text-[40px] leading-[1.2] mb-6">
        <strong className="primary-text-color">Lebnon Rental:</strong> Your
        Gateway to Serenity
      </h2>
    </div>

    <div className="flex flex-col lg:flex-row gap-5">
      {/* Left Section */}
      <div className="flex-1 flex flex-col gap-5">
        <div className="min-h-[200px]">
          <p className="max-w-[720px] leading-[1.4]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent
            tempor, nunc a ultricies vulputate, quam dolor tincidunt tellus, et
            vehicula urna dolor vel dui.
          </p>

          <a
            className="mt-6 mb-6 underline text-base font-semibold inline-flex gap-1.5 items-center hover:no-underline"
            href="#"
          >
            <span>Read about us</span>
            <Image
              src="/arrow-right-icon.svg"
              alt="Icon"
              width={16}
              height={13}
            />
          </a>
        </div>

        <Image
          src="/product.png"
          alt="Icon"
          width={810}
          height={420}
          className="w-full h-[220px] sm:h-[320px] lg:h-[420px] object-cover rounded-[20px]"
        />
      </div>

      {/* Right Section */}
      <div className="grid grid-cols-2 gap-4 lg:flex lg:flex-col lg:gap-5">
        <Image
          src="/product.png"
          alt="Icon"
          width={310}
          height={420}
          className="w-full h-[160px] sm:h-[220px] lg:h-[310px] object-cover rounded-[20px]"
        />
        <Image
          src="/product.png"
          alt="Icon"
          width={310}
          height={420}
          className="w-full h-[160px] sm:h-[220px] lg:h-[310px] object-cover rounded-[20px]"
        />
      </div>
    </div>
  </div>
);

export default HomeSerenity;
