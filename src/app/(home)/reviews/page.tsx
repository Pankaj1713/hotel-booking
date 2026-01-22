"use client";
import Image from "next/image";

const Reviews = () => {
  return (
    <div>
      <div className="container mx-auto">
        <div className="mt-8 mb-16">
          <div className="mb-4">
            <a
              className="w-[32px] h-[32px] inline-flex justify-center items-center rounded-full transition-colors duration-300 ease-in-out hover:bg-gray-200"
              href="javscript://"
            >
              <Image
                src="/chevron-arrow-black-left.svg"
                alt="Icon"
                width={10}
                height={17}
              />
            </a>
          </div>

          <section>
            <h6 className="flex text-[24px] font-semibold mb-6 gap-3">
              Reviews -{" "}
              <span className="font-normal text-[20px] flex items-center gap-1.5">
                <Image
                  src="/rating-star.svg"
                  alt="Icon"
                  width={24}
                  height={23}
                />
                <span>4.5 (150)</span>
              </span>
            </h6>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className="rounded-[16px] border border-color p-8 gap-10"
                >
                  <div>
                    <div className="flex justify-between gap-3">
                      <div className="flex flex-1 items-center gap-3">
                        <div>
                          <Image
                            className="rounded-full w-[40px] h-[40px] object-cover object-center"
                            src="/profile.png"
                            alt="Icon"
                            width={40}
                            height={40}
                          />
                        </div>
                        <div>
                          <h6>William</h6>
                          <div className="flex items-center gap-2.5">
                            <div className="flex gap-1 mt-1">
                              {[...Array(5)].map((_, j) => (
                                <span key={j}>
                                  <Image
                                    src="/rating-star.svg"
                                    alt="Icon"
                                    width={18}
                                    height={18}
                                  />
                                </span>
                              ))}
                            </div>
                            <p className="text-sm pt-1 whitespace-nowrap">
                              5.0 • July 2025
                            </p>
                          </div>
                        </div>
                      </div>
                      <div>
                        <a
                          className="w-8 h-8 hover:bg-gray-100 flex justify-center items-center rounded-full transition-colors duration-300 ease-in-out"
                          href="javascript://"
                        >
                          <span className="block space-y-0.5">
                            <span className="block w-1 h-1 bg-[#353535] rounded-full"></span>
                            <span className="block w-1 h-1 bg-[#353535] rounded-full"></span>
                            <span className="block w-1 h-1 bg-[#353535] rounded-full"></span>
                          </span>
                        </a>
                      </div>
                    </div>
                    <div>
                      <p className="light-text-color text-sm mt-4">
                        Nunc tempus vulputate fringilla. Aenean quis felis quis
                        nulla aliquet dapibus iaculis nec lorem. Nullam vel est
                        non purus aliquam pretium eget sit amet nulla.
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Reviews;
