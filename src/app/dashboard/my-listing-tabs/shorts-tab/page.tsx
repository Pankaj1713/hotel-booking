"use client";
import Image from "next/image";
const ShortsTab = () => {
  return (
    <section>
      <div>
        <label className="text-[20px] font-bold mb-4 inline-block">
          Shorts
        </label>
        <div className="w-full h-[196px] border border-dashed border-color-2 rounded-[12px] relative">
          <div className="absolute w-full h-full flex justify-center items-center">
            <div className="text-center">
              <i className="flex justify-center mb-5">
                <Image
                  src="/upload-gray-icon.svg"
                  alt="Icon"
                  width={28}
                  height={34}
                />
              </i>
              <p className="text-sm light-text-color mb-3">
                Upload short video (max 100 mb)
              </p>
              <span className="primary-btn">Upload Photos</span>
            </div>
          </div>
          <input
            className="absolute w-full h-full cursor-pointer opacity-0"
            type="file"
          />
        </div>
      </div>
      <div className="mt-6">
        <label className="text-[20px] font-bold mb-4 inline-block">
          Uploaded Shorts
        </label>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          <div className="card relative overflow-hidden rounded-[16px]">
            <div>
              <div className="absolute z-20 flex justify-end p-4 left-0 right-0">
                <a
                  className="w-[32px] h-[32px] bg-white rounded-full flex items-center justify-center transition-colors duration-300 ease-in-out hover:bg-red-300"
                  href="javascript://"
                >
                  <Image
                    src="/delete-black-icon.svg"
                    alt="Icon"
                    width={11}
                    height={14}
                  />
                </a>
              </div>
              <Image
                className="w-full h-[520px] object-cover object-center rounded-[16px]"
                src="/product.png"
                alt="Icon"
                width={305}
                height={520}
              />
            </div>
            <div className="bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0.4)_100%)] absolute top-0 left-0 right-0 bottom-0 z-10">
              <div className="flex items-center gap-2 absolute left-4 bottom-4">
                <div>
                  <Image
                    className="w-[40px] h-[40px] object-cover object-center rounded-full"
                    src="/product.png"
                    alt="Icon"
                    width={40}
                    height={40}
                  />
                </div>
                <div>
                  <h6 className="text-base font-semibold text-white">
                    Seaside Serenity Villa
                  </h6>
                  <p className="text-sm text-white gap-0.5 flex items-center">
                    <i>
                      <Image
                        className="w-[17px] h-[14px]"
                        src="/eye-icon.svg"
                        alt="Icon"
                        width={17}
                        height={14}
                      />
                    </i>
                    <span></span> 600 views{" "}
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="card relative overflow-hidden rounded-[16px]">
            <div>
              <div className="absolute z-20 flex justify-end p-4 left-0 right-0">
                <a
                  className="w-[32px] h-[32px] bg-white rounded-full flex items-center justify-center transition-colors duration-300 ease-in-out hover:bg-red-300"
                  href="javascript://"
                >
                  <Image
                    src="/delete-black-icon.svg"
                    alt="Icon"
                    width={11}
                    height={14}
                  />
                </a>
              </div>
              <Image
                className="w-full h-[520px] object-cover object-center rounded-[16px]"
                src="/product.png"
                alt="Icon"
                width={305}
                height={520}
              />
            </div>
            <div className="bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0.4)_100%)] absolute top-0 left-0 right-0 bottom-0 z-10">
              <div className="flex items-center gap-2 absolute left-4 bottom-4">
                <div>
                  <Image
                    className="w-[40px] h-[40px] object-cover object-center rounded-full"
                    src="/product.png"
                    alt="Icon"
                    width={40}
                    height={40}
                  />
                </div>
                <div>
                  <h6 className="text-base font-semibold text-white">
                    Seaside Serenity Villa
                  </h6>
                  <p className="text-sm text-white gap-0.5 flex items-center">
                    <i>
                      <Image
                        className="w-[17px] h-[14px]"
                        src="/eye-icon.svg"
                        alt="Icon"
                        width={17}
                        height={14}
                      />
                    </i>
                    <span></span> 600 views{" "}
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="card relative overflow-hidden rounded-[16px]">
            <div>
              <div className="absolute z-20 flex justify-end p-4 left-0 right-0">
                <a
                  className="w-[32px] h-[32px] bg-white rounded-full flex items-center justify-center transition-colors duration-300 ease-in-out hover:bg-red-300"
                  href="javascript://"
                >
                  <Image
                    src="/delete-black-icon.svg"
                    alt="Icon"
                    width={11}
                    height={14}
                  />
                </a>
              </div>
              <Image
                className="w-full h-[520px] object-cover object-center rounded-[16px]"
                src="/product.png"
                alt="Icon"
                width={305}
                height={520}
              />
            </div>
            <div className="bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0.4)_100%)] absolute top-0 left-0 right-0 bottom-0 z-10">
              <div className="flex items-center gap-2 absolute left-4 bottom-4">
                <div>
                  <Image
                    className="w-[40px] h-[40px] object-cover object-center rounded-full"
                    src="/product.png"
                    alt="Icon"
                    width={40}
                    height={40}
                  />
                </div>
                <div>
                  <h6 className="text-base font-semibold text-white">
                    Seaside Serenity Villa
                  </h6>
                  <p className="text-sm text-white gap-0.5 flex items-center">
                    <i>
                      <Image
                        className="w-[17px] h-[14px]"
                        src="/eye-icon.svg"
                        alt="Icon"
                        width={17}
                        height={14}
                      />
                    </i>
                    <span></span> 600 views{" "}
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="card relative overflow-hidden rounded-[16px]">
            <div>
              <div className="absolute z-20 flex justify-end p-4 left-0 right-0">
                <a
                  className="w-[32px] h-[32px] bg-white rounded-full flex items-center justify-center transition-colors duration-300 ease-in-out hover:bg-red-300"
                  href="javascript://"
                >
                  <Image
                    src="/delete-black-icon.svg"
                    alt="Icon"
                    width={11}
                    height={14}
                  />
                </a>
              </div>
              <Image
                className="w-full h-[520px] object-cover object-center rounded-[16px]"
                src="/product.png"
                alt="Icon"
                width={305}
                height={520}
              />
            </div>
            <div className="bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0.4)_100%)] absolute top-0 left-0 right-0 bottom-0 z-10">
              <div className="flex items-center gap-2 absolute left-4 bottom-4">
                <div>
                  <Image
                    className="w-[40px] h-[40px] object-cover object-center rounded-full"
                    src="/product.png"
                    alt="Icon"
                    width={40}
                    height={40}
                  />
                </div>
                <div>
                  <h6 className="text-base font-semibold text-white">
                    Seaside Serenity Villa
                  </h6>
                  <p className="text-sm text-white gap-0.5 flex items-center">
                    <i>
                      <Image
                        className="w-[17px] h-[14px]"
                        src="/eye-icon.svg"
                        alt="Icon"
                        width={17}
                        height={14}
                      />
                    </i>
                    <span></span> 600 views{" "}
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="card relative overflow-hidden rounded-[16px]">
            <div>
              <div className="absolute z-20 flex justify-end p-4 left-0 right-0">
                <a
                  className="w-[32px] h-[32px] bg-white rounded-full flex items-center justify-center transition-colors duration-300 ease-in-out hover:bg-red-300"
                  href="javascript://"
                >
                  <Image
                    src="/delete-black-icon.svg"
                    alt="Icon"
                    width={11}
                    height={14}
                  />
                </a>
              </div>
              <Image
                className="w-full h-[520px] object-cover object-center rounded-[16px]"
                src="/product.png"
                alt="Icon"
                width={305}
                height={520}
              />
            </div>
            <div className="bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0.4)_100%)] absolute top-0 left-0 right-0 bottom-0 z-10">
              <div className="flex items-center gap-2 absolute left-4 bottom-4">
                <div>
                  <Image
                    className="w-[40px] h-[40px] object-cover object-center rounded-full"
                    src="/product.png"
                    alt="Icon"
                    width={40}
                    height={40}
                  />
                </div>
                <div>
                  <h6 className="text-base font-semibold text-white">
                    Seaside Serenity Villa
                  </h6>
                  <p className="text-sm text-white gap-0.5 flex items-center">
                    <i>
                      <Image
                        className="w-[17px] h-[14px]"
                        src="/eye-icon.svg"
                        alt="Icon"
                        width={17}
                        height={14}
                      />
                    </i>
                    <span></span> 600 views{" "}
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="card relative overflow-hidden">
            <div>
              <div className="absolute z-20 flex justify-end p-4 left-0 right-0">
                <a
                  className="w-[32px] h-[32px] bg-white rounded-full flex items-center justify-center transition-colors duration-300 ease-in-out hover:bg-red-300"
                  href="javascript://"
                >
                  <Image
                    src="/delete-black-icon.svg"
                    alt="Icon"
                    width={11}
                    height={14}
                  />
                </a>
              </div>
              <Image
                className="w-full h-[520px] object-cover object-center rounded-[16px]"
                src="/product.png"
                alt="Icon"
                width={305}
                height={520}
              />
            </div>
            <div className="bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0.4)_100%)] absolute top-0 left-0 right-0 bottom-0 z-10">
              <div className="flex items-center gap-2 absolute left-4 bottom-4">
                <div>
                  <Image
                    className="w-[40px] h-[40px] object-cover object-center rounded-full"
                    src="/product.png"
                    alt="Icon"
                    width={40}
                    height={40}
                  />
                </div>
                <div>
                  <h6 className="text-base font-semibold text-white">
                    Seaside Serenity Villa
                  </h6>
                  <p className="text-sm text-white gap-0.5 flex items-center">
                    <i>
                      <Image
                        className="w-[17px] h-[14px]"
                        src="/eye-icon.svg"
                        alt="Icon"
                        width={17}
                        height={14}
                      />
                    </i>
                    <span></span> 600 views{" "}
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="card relative overflow-hidden">
            <div>
              <div className="absolute z-20 flex justify-end p-4 left-0 right-0">
                <a
                  className="w-[32px] h-[32px] bg-white rounded-full flex items-center justify-center transition-colors duration-300 ease-in-out hover:bg-red-300"
                  href="javascript://"
                >
                  <Image
                    src="/delete-black-icon.svg"
                    alt="Icon"
                    width={11}
                    height={14}
                  />
                </a>
              </div>
              <Image
                className="w-full h-[520px] object-cover object-center rounded-[16px]"
                src="/product.png"
                alt="Icon"
                width={305}
                height={520}
              />
            </div>
            <div className="bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0.4)_100%)] absolute top-0 left-0 right-0 bottom-0 z-10">
              <div className="flex items-center gap-2 absolute left-4 bottom-4">
                <div>
                  <Image
                    className="w-[40px] h-[40px] object-cover object-center rounded-full"
                    src="/product.png"
                    alt="Icon"
                    width={40}
                    height={40}
                  />
                </div>
                <div>
                  <h6 className="text-base font-semibold text-white">
                    Seaside Serenity Villa
                  </h6>
                  <p className="text-sm text-white gap-0.5 flex items-center">
                    <i>
                      <Image
                        className="w-[17px] h-[14px]"
                        src="/eye-icon.svg"
                        alt="Icon"
                        width={17}
                        height={14}
                      />
                    </i>
                    <span></span> 600 views{" "}
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="card relative overflow-hidden">
            <div>
              <div className="absolute z-20 flex justify-end p-4 left-0 right-0">
                <a
                  className="w-[32px] h-[32px] bg-white rounded-full flex items-center justify-center transition-colors duration-300 ease-in-out hover:bg-red-300"
                  href="javascript://"
                >
                  <Image
                    src="/delete-black-icon.svg"
                    alt="Icon"
                    width={11}
                    height={14}
                  />
                </a>
              </div>
              <Image
                className="w-full h-[520px] object-cover object-center rounded-[16px]"
                src="/product.png"
                alt="Icon"
                width={305}
                height={520}
              />
            </div>
            <div className="bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0.4)_100%)] absolute top-0 left-0 right-0 bottom-0 z-10">
              <div className="flex items-center gap-2 absolute left-4 bottom-4">
                <div>
                  <Image
                    className="w-[40px] h-[40px] object-cover object-center rounded-full"
                    src="/product.png"
                    alt="Icon"
                    width={40}
                    height={40}
                  />
                </div>
                <div>
                  <h6 className="text-base font-semibold text-white">
                    Seaside Serenity Villa
                  </h6>
                  <p className="text-sm text-white gap-0.5 flex items-center">
                    <i>
                      <Image
                        className="w-[17px] h-[14px]"
                        src="/eye-icon.svg"
                        alt="Icon"
                        width={17}
                        height={14}
                      />
                    </i>
                    <span></span> 600 views{" "}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ShortsTab;
