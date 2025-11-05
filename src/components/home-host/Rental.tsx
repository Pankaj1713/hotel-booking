import Image from "next/image";
const serenity = () => (
  <div>
    <div className="max-w-[404px] mx-auto">
      <h2 className="text-[40px] leading-[1.2] mb-10 text-center">
        Why host on{" "}
        <strong className="primary-text-color">Lebnon Rental</strong>
      </h2>
    </div>

    <div className="flex flex-col lg:flex-row gap-5">
      <div className="flex-1 flex flex-col gap-5">
        <div className="min-h-[200px]">
          <p className="max-w-[720px] leading-[1.4]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent
            tempor, nunc a ultricies vulputate, quam dolor tincidunt tellus, et
            vehicula urna dolor vel dui. Cras vestibulum consequat magna, eu
            dictum felis malesuada et. Suspendisse est est, congue non tempus
            sit amet, condimentum at enim.
          </p>
          <a
            className="mt-6 mb-6 underline text-base font-semibold inline-flex gap-1.5 items-center hover:no-underline"
            href="javascript://"
          >
            <span>Read about us</span>{" "}
            <i>
              <Image
                src="/arrow-right-icon.svg"
                alt="Icon"
                width={16}
                height={13}
              />
            </i>
          </a>
        </div>
        <div>
          <Image
            src="/product.png"
            alt="Icon"
            width={810}
            height={420}
            className="w-full h-[420px] rounded-[20px]"
          />
        </div>
      </div>
      <div className="flex flex-col gap-5">
        <div>
          <Image
            src="/product.png"
            alt="Icon"
            width={310}
            height={420}
            className="w-full h-[310px] rounded-[20px]"
          />
        </div>
        <div>
          <Image
            src="/product.png"
            alt="Icon"
            width={310}
            height={420}
            className="w-full h-[310px] rounded-[20px]"
          />
        </div>
      </div>
    </div>
  </div>
);
export default serenity;
