import Image from "next/image";
const reviews = () => (
  <div>
    <div className="flex flex-col lg:flex-row justify-between items-center mb-10 gap-12 text-center sm:text-start">
      <div>
        <h2 className="text-[40px] text-[#073A56] font-bold leading-1.2">What Our Guests Say</h2>
      </div>
      <div>
        <a className="primary-btn" href="javascript://">Review us on google</a>
      </div>
    </div>
    <div className="flex flex-col sm:flex-row gap-5">
      <div className="rounded-[16px] border border-color p-8 gap-10">
        <div>
          <div className="flex items-center gap-3">
            <div>
              <Image className="rounded-full w-[40px] h-[40px] object-cover object-center" src="/profile.png" alt="Icon" width={40} height={40} />
            </div>
            <div>
              <h6>William</h6>
              <div className="flex gap-1 mt-1">
                <span>
                  <Image src="/rating-star.svg" alt="Icon" width={18} height={18} />
                </span>
                <span>
                  <Image src="/rating-star.svg" alt="Icon" width={18} height={18} />
                </span>
                <span>
                  <Image src="/rating-star.svg" alt="Icon" width={18} height={18} />
                </span>
                <span>
                  <Image src="/rating-star.svg" alt="Icon" width={18} height={18} />
                </span>
                <span>
                  <Image src="/rating-star.svg" alt="Icon" width={18} height={18} />
                </span>
              </div>
            </div>
          </div>
          <div>
            <p className="light-text-color text-sm mt-4">Nunc tempus vulputate fringilla. Aenean quis felis quis nulla aliquet dapibus iaculis nec lorem. Nullam vel est non purus aliquam pretium eget sit amet nulla.</p>
          </div>
        </div>
      </div>
      <div className="rounded-[16px] border border-color p-8 gap-10">
        <div>
          <div className="flex items-center gap-3">
            <div>
              <Image className="rounded-full w-[40px] h-[40px] object-cover object-center" src="/profile.png" alt="Icon" width={40} height={40} />
            </div>
            <div>
              <h6>William</h6>
              <div className="flex gap-1 mt-1">
                <span>
                  <Image src="/rating-star.svg" alt="Icon" width={18} height={18} />
                </span>
                <span>
                  <Image src="/rating-star.svg" alt="Icon" width={18} height={18} />
                </span>
                <span>
                  <Image src="/rating-star.svg" alt="Icon" width={18} height={18} />
                </span>
                <span>
                  <Image src="/rating-star.svg" alt="Icon" width={18} height={18} />
                </span>
                <span>
                  <Image src="/rating-star.svg" alt="Icon" width={18} height={18} />
                </span>
              </div>
            </div>
          </div>
          <div>
            <p className="light-text-color text-sm mt-4">Nunc tempus vulputate fringilla. Aenean quis felis quis nulla aliquet dapibus iaculis nec lorem. Nullam vel est non purus aliquam pretium eget sit amet nulla.</p>
          </div>
        </div>
      </div>
      <div className="rounded-[16px] border border-color p-8 gap-10">
        <div>
          <div className="flex items-center gap-3">
            <div>
              <Image className="rounded-full w-[40px] h-[40px] object-cover object-center" src="/profile.png" alt="Icon" width={40} height={40} />
            </div>
            <div>
              <h6>William</h6>
              <div className="flex gap-1 mt-1">
                <span>
                  <Image src="/rating-star.svg" alt="Icon" width={18} height={18} />
                </span>
                <span>
                  <Image src="/rating-star.svg" alt="Icon" width={18} height={18} />
                </span>
                <span>
                  <Image src="/rating-star.svg" alt="Icon" width={18} height={18} />
                </span>
                <span>
                  <Image src="/rating-star.svg" alt="Icon" width={18} height={18} />
                </span>
                <span>
                  <Image src="/rating-star.svg" alt="Icon" width={18} height={18} />
                </span>
              </div>
            </div>
          </div>
          <div>
            <p className="light-text-color text-sm mt-4">Nunc tempus vulputate fringilla. Aenean quis felis quis nulla aliquet dapibus iaculis nec lorem. Nullam vel est non purus aliquam pretium eget sit amet nulla.</p>
          </div>
        </div>
      </div>

    </div>
  </div>
);
export default reviews;