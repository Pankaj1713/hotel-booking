import Image from "next/image";
export default function Home() {
  return (
    <div>
      <div className="container mx-auto">
        <div className="flex">
          <div className="w-full xl:w-[55%] relative ">
            <div className="h-[calc(100vh-190px)] xl:h-[calc(100vh-162px)] overflow-y-auto pb-14 pr-0 xl:pr-16">
              <h2 className="text-[32px] font-bold my-8">What’s next?</h2>
              <p className="light-text-color">Before publishing your listing make sure everything looks good. </p>
              <div className="border border-color-2 p-[32px] rounded-[20px]">
                <h5 className="text-lg font-bold">Verify a few details and publish</h5>
                <p className="light-text-color text-sm mt-1">We’ll let you know if you need to confirm your identity or register with the local government.</p>
                <div> Complete</div>
              </div>

            </div>
            <div className="sticky xl:absolute bottom-0 left-0 right-0 pb-8 bg-white pr-0 xl:pr-16">
              <div className="border-t-1 border-color-2 pt-4 flex justify-between items-center">
                <div>
                  <button className="h-[56px] text-base px-6 rounded-[9px] bg-transparent flex items-center gap-5 transition-colors duration-300 ease-in-out hover:bg-gray-100"> <i><Image
                    src="/chevron-arrow-black-left.svg"
                    alt="Icon"
                    width={7}
                    height={11}
                  /></i> Back</button>
                </div>

                <div>
                  <button className="primary-btn min-w-[179px] flex items-center gap-5">Next <i><Image
                    src="/chevron-arrow-white-right.svg"
                    alt="Icon"
                    width={7}
                    height={11}
                  /></i> </button>
                </div>
              </div>
            </div>
          </div>
          <div className="w-[45%] hidden xl:flex bg-[#EAEAEA]">
            sadf
          </div>
        </div>
      </div>

    </div>
  );
}
