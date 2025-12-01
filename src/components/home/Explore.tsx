import Image from "next/image";
import Link from "next/link";
const herobanner = () => (
  <div>
    <div className="flex justify-between items-center mb-10">
      <div>
        <h2 className="md:text-[40px] text-[20px] leading-[1.2]">
          Explore Stays on{" "}
          <strong className="primary-text-color block">Lebnon Rental</strong>{" "}
        </h2>
      </div>
      <div>
        <Link className="outline-btn" href="/listing-all">
          Explore All{" "}
          <i>
            <Image
              src="/arrow-right-icon2.svg"
              alt="Icon"
              width={16}
              height={13}
            />
          </i>{" "}
        </Link>
      </div>
    </div>
    <div className="relative">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
        <div className="card rounded-[16px] border border-color transition-shadow hover:shadow-[0_12px_24px_0_#0000001F] overflow-hidden">
          <div className="relative">
            <a
              className="w-[32px] h-[32px] rounded-full bg-white absolute top-5 right-5 bg-[url('/heart-icon.svg')] bg-center bg-no-repeat bg-size-[19px]"
              href="javascript://"
            ></a>
            <Image
              src="/product.png"
              alt="Icon"
              width={305}
              height={220}
              className="w-full h-[220px]"
            />
          </div>
          <div className="p-4">
            <div className="space-y-2">
              <Link
                href="/details"
                className="text-base block font-semibold cursor-pointer hover:underline"
              >
                Seaside Serenity Villa
              </Link>
              <p className="flex items-center gap-1.5">
                <i>
                  <Image
                    src="/star-icon.svg"
                    alt="Icon"
                    width={16}
                    height={16}
                  />
                </i>
                <span className="text-sm">4.5 (150)</span>
              </p>
              <p className="flex items-center gap-1.5">
                <i>
                  <Image
                    src="/location2-icon.svg"
                    alt="Icon"
                    width={12}
                    height={15}
                  />
                </i>{" "}
                <span>Beirut, Lebanon, Middle East</span>{" "}
              </p>
            </div>
            <div className="flex justify-between mt-6">
              <p className="primary-text-color">
                <strong>$100</strong>/night
              </p>
              <Link className="flex gap-1.5 items-center" href="/details">
                <span className="underline hover:no-underline">
                  View Details
                </span>{" "}
                <i>
                  <Image
                    src="/arrow-right-icon.svg"
                    alt="Icon"
                    width={16}
                    height={13}
                  />
                </i>
              </Link>
            </div>
          </div>
        </div>
        <div className="card rounded-[16px] border border-color transition-shadow hover:shadow-[0_12px_24px_0_#0000001F] overflow-hidden">
          <div className="relative">
            <a
              className="w-[32px] h-[32px] rounded-full bg-white absolute top-5 right-5 bg-[url('/heart-red-icon.svg')] bg-center bg-no-repeat bg-size-[19px]"
              href="javascript://"
            ></a>
            <Image
              src="/product.png"
              alt="Icon"
              width={305}
              height={220}
              className="w-full h-[220px]"
            />
          </div>
          <div className="p-4">
            <div className="space-y-2">
              <Link
                href="/details"
                className="text-base block font-semibold cursor-pointer hover:underline"
              >
                Seaside Serenity Villa
              </Link>
              <p className="flex items-center gap-1.5">
                <i>
                  <Image
                    src="/star-icon.svg"
                    alt="Icon"
                    width={16}
                    height={16}
                  />
                </i>
                <span className="text-sm">4.5 (150)</span>
              </p>
              <p className="flex items-center gap-1.5">
                <i>
                  <Image
                    src="/location2-icon.svg"
                    alt="Icon"
                    width={12}
                    height={15}
                  />
                </i>{" "}
                <span>Beirut, Lebanon, Middle East</span>{" "}
              </p>
            </div>
            <div className="flex justify-between mt-6">
              <p className="primary-text-color">
                <strong>$100</strong>/night
              </p>
              <Link className="flex gap-1.5 items-center" href="/details">
                <span className="underline hover:no-underline">
                  View Details
                </span>{" "}
                <i>
                  <Image
                    src="/arrow-right-icon.svg"
                    alt="Icon"
                    width={16}
                    height={13}
                  />
                </i>
              </Link>
            </div>
          </div>
        </div>
        <div className="card rounded-[16px] border border-color transition-shadow hover:shadow-[0_12px_24px_0_#0000001F] overflow-hidden">
          <div className="relative">
            <a
              className="w-[32px] h-[32px] rounded-full bg-white absolute top-5 right-5 bg-[url('/heart-red-icon.svg')] bg-center bg-no-repeat bg-size-[19px]"
              href="javascript://"
            ></a>
            <Image
              src="/product.png"
              alt="Icon"
              width={305}
              height={220}
              className="w-full h-[220px]"
            />
          </div>
          <div className="p-4">
            <div className="space-y-2">
              <h4 className="text-base font-semibold cursor-pointer hover:underline">
                Seaside Serenity Villa
              </h4>
              <p className="flex items-center gap-1.5">
                <i>
                  <Image
                    src="/star-icon.svg"
                    alt="Icon"
                    width={16}
                    height={16}
                  />
                </i>
                <span className="text-sm">4.5 (150)</span>
              </p>
              <p className="flex items-center gap-1.5">
                <i>
                  <Image
                    src="/location2-icon.svg"
                    alt="Icon"
                    width={12}
                    height={15}
                  />
                </i>{" "}
                <span>Beirut, Lebanon, Middle East</span>{" "}
              </p>
            </div>
            <div className="flex justify-between mt-6">
              <p className="primary-text-color">
                <strong>$100</strong>/night
              </p>
              <a className="flex gap-1.5 items-center" href="javascript://">
                <span className="underline hover:no-underline">
                  View Details
                </span>{" "}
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
          </div>
        </div>
        <div className="card rounded-[16px] border border-color transition-shadow hover:shadow-[0_12px_24px_0_#0000001F] overflow-hidden">
          <div className="relative">
            <a
              className="w-[32px] h-[32px] rounded-full bg-white absolute top-5 right-5 bg-[url('/heart-icon.svg')] bg-center bg-no-repeat bg-size-[19px]"
              href="javascript://"
            ></a>
            <Image
              src="/product.png"
              alt="Icon"
              width={305}
              height={220}
              className="w-full h-[220px]"
            />
          </div>
          <div className="p-4">
            <div className="space-y-2">
              <h4 className="text-base font-semibold cursor-pointer hover:underline">
                Seaside Serenity Villa
              </h4>
              <p className="flex items-center gap-1.5">
                <i>
                  <Image
                    src="/star-icon.svg"
                    alt="Icon"
                    width={16}
                    height={16}
                  />
                </i>
                <span className="text-sm">4.5 (150)</span>
              </p>
              <p className="flex items-center gap-1.5">
                <i>
                  <Image
                    src="/location2-icon.svg"
                    alt="Icon"
                    width={12}
                    height={15}
                  />
                </i>{" "}
                <span>Beirut, Lebanon, Middle East</span>{" "}
              </p>
            </div>
            <div className="flex justify-between mt-6">
              <p className="primary-text-color">
                <strong>$100</strong>/night
              </p>
              <a className="flex gap-1.5 items-center" href="javascript://">
                <span className="underline hover:no-underline">
                  View Details
                </span>{" "}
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
          </div>
        </div>
        <div className="card rounded-[16px] border border-color transition-shadow hover:shadow-[0_12px_24px_0_#0000001F] overflow-hidden">
          <div className="relative">
            <a
              className="w-[32px] h-[32px] rounded-full bg-white absolute top-5 right-5 bg-[url('/heart-icon.svg')] bg-center bg-no-repeat bg-size-[19px]"
              href="javascript://"
            ></a>
            <Image
              src="/product.png"
              alt="Icon"
              width={305}
              height={220}
              className="w-full h-[220px]"
            />
          </div>
          <div className="p-4">
            <div className="space-y-2">
              <h4 className="text-base font-semibold cursor-pointer hover:underline">
                Seaside Serenity Villa
              </h4>
              <p className="flex items-center gap-1.5">
                <i>
                  <Image
                    src="/star-icon.svg"
                    alt="Icon"
                    width={16}
                    height={16}
                  />
                </i>
                <span className="text-sm">4.5 (150)</span>
              </p>
              <p className="flex items-center gap-1.5">
                <i>
                  <Image
                    src="/location2-icon.svg"
                    alt="Icon"
                    width={12}
                    height={15}
                  />
                </i>{" "}
                <span>Beirut, Lebanon, Middle East</span>{" "}
              </p>
            </div>
            <div className="flex justify-between mt-6">
              <p className="primary-text-color">
                <strong>$100</strong>/night
              </p>
              <a className="flex gap-1.5 items-center" href="javascript://">
                <span className="underline hover:no-underline">
                  View Details
                </span>{" "}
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
          </div>
        </div>
        <div className="card rounded-[16px] border border-color transition-shadow hover:shadow-[0_12px_24px_0_#0000001F] overflow-hidden">
          <div className="relative">
            <a
              className="w-[32px] h-[32px] rounded-full bg-white absolute top-5 right-5 bg-[url('/heart-icon.svg')] bg-center bg-no-repeat bg-size-[19px]"
              href="javascript://"
            ></a>
            <Image
              src="/product.png"
              alt="Icon"
              width={305}
              height={220}
              className="w-full h-[220px]"
            />
          </div>
          <div className="p-4">
            <div className="space-y-2">
              <h4 className="text-base font-semibold cursor-pointer hover:underline">
                Seaside Serenity Villa
              </h4>
              <p className="flex items-center gap-1.5">
                <i>
                  <Image
                    src="/star-icon.svg"
                    alt="Icon"
                    width={16}
                    height={16}
                  />
                </i>
                <span className="text-sm">4.5 (150)</span>
              </p>
              <p className="flex items-center gap-1.5">
                <i>
                  <Image
                    src="/location2-icon.svg"
                    alt="Icon"
                    width={12}
                    height={15}
                  />
                </i>{" "}
                <span>Beirut, Lebanon, Middle East</span>{" "}
              </p>
            </div>
            <div className="flex justify-between mt-6">
              <p className="primary-text-color">
                <strong>$100</strong>/night
              </p>
              <a className="flex gap-1.5 items-center" href="javascript://">
                <span className="underline hover:no-underline">
                  View Details
                </span>{" "}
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
          </div>
        </div>
        <div className="card rounded-[16px] border border-color transition-shadow hover:shadow-[0_12px_24px_0_#0000001F] overflow-hidden">
          <div className="relative">
            <a
              className="w-[32px] h-[32px] rounded-full bg-white absolute top-5 right-5 bg-[url('/heart-icon.svg')] bg-center bg-no-repeat bg-size-[19px]"
              href="javascript://"
            ></a>
            <Image
              src="/product.png"
              alt="Icon"
              width={305}
              height={220}
              className="w-full h-[220px]"
            />
          </div>
          <div className="p-4">
            <div className="space-y-2">
              <h4 className="text-base font-semibold cursor-pointer hover:underline">
                Seaside Serenity Villa
              </h4>
              <p className="flex items-center gap-1.5">
                <i>
                  <Image
                    src="/star-icon.svg"
                    alt="Icon"
                    width={16}
                    height={16}
                  />
                </i>
                <span className="text-sm">4.5 (150)</span>
              </p>
              <p className="flex items-center gap-1.5">
                <i>
                  <Image
                    src="/location2-icon.svg"
                    alt="Icon"
                    width={12}
                    height={15}
                  />
                </i>{" "}
                <span>Beirut, Lebanon, Middle East</span>{" "}
              </p>
            </div>
            <div className="flex justify-between mt-6">
              <p className="primary-text-color">
                <strong>$100</strong>/night
              </p>
              <a className="flex gap-1.5 items-center" href="javascript://">
                <span className="underline hover:no-underline">
                  View Details
                </span>{" "}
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
          </div>
        </div>
        <div className="card rounded-[16px] border border-color transition-shadow hover:shadow-[0_12px_24px_0_#0000001F] overflow-hidden">
          <div className="relative">
            <a
              className="w-[32px] h-[32px] rounded-full bg-white absolute top-5 right-5 bg-[url('/heart-icon.svg')] bg-center bg-no-repeat bg-size-[19px]"
              href="javascript://"
            ></a>
            <Image
              src="/product.png"
              alt="Icon"
              width={305}
              height={220}
              className="w-full h-[220px]"
            />
          </div>
          <div className="p-4">
            <div className="space-y-2">
              <h4 className="text-base font-semibold cursor-pointer hover:underline">
                Seaside Serenity Villa
              </h4>
              <p className="flex items-center gap-1.5">
                <i>
                  <Image
                    src="/star-icon.svg"
                    alt="Icon"
                    width={16}
                    height={16}
                  />
                </i>
                <span className="text-sm">4.5 (150)</span>
              </p>
              <p className="flex items-center gap-1.5">
                <i>
                  <Image
                    src="/location2-icon.svg"
                    alt="Icon"
                    width={12}
                    height={15}
                  />
                </i>{" "}
                <span>Beirut, Lebanon, Middle East</span>{" "}
              </p>
            </div>
            <div className="flex justify-between mt-6">
              <p className="primary-text-color">
                <strong>$100</strong>/night
              </p>
              <a className="flex gap-1.5 items-center" href="javascript://">
                <span className="underline hover:no-underline">
                  View Details
                </span>{" "}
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
          </div>
        </div>
      </div>
    </div>
  </div>
);
export default herobanner;
