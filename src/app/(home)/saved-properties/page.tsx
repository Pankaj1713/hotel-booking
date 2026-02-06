"use client";
import Image from "next/image";
import Link from "next/link";

const SavedProperties = () => {
  return (
    <div>
      <div className="container mx-auto">
        <div className="mt-8 mb-16">
          <div className="mb-4">
            <Link
              className="w-[32px] h-[32px] inline-flex justify-center items-center rounded-full transition-colors duration-300 ease-in-out hover:bg-gray-200"
              href="/saved"
            >
              <Image
                src="/chevron-arrow-black-left.svg"
                alt="Icon"
                width={10}
                height={17}
              />
            </Link>
          </div>
          <div className="mb-10">
            <h6 className="text-[24px] font-semibold">Beirut</h6>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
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
          </div>
        </div>
      </div>
    </div>
  );
};

export default SavedProperties;
