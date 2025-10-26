import Image from "next/image";
export default function Home() {
  return (
    <div>
      <div className="container mx-auto">
        <div className="flex">
          <div className="w-full xl:w-[55%] relative ">
            <div className="h-[calc(100vh-190px)] xl:h-[calc(100vh-162px)] overflow-y-auto pb-14 pr-0 xl:pr-16">
              <h2 className="text-[32px] font-bold my-8">Create a title for your listing?</h2>
              <p className="mb-8 light-text-color leading-6">Catch guests' attention with a listing title that highlights what makes your place special. This can not be your business name.</p>

              <div>
                <input className="form-control" placeholder="Enter title" type="text" />
                 <p className="font-medium text-end mt-2">0/50</p>
              </div>

              <div className="mt-10">
                <h5 className="text-[20px] font-bold">Describe your place to guests</h5>
                <p className="mt-5 light-text-color leading-6">Write a quick summary of your place. You can highlight what is special about your space, your business and how you will interact with guests. Do not include business name or contact information.</p>
              </div>

              <div className="mt-6">
                <textarea className="form-control textarea" placeholder="Type here..."></textarea>
                 <p className="font-medium text-end mt-2">0/200</p>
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
          <div className="w-[45%] hidden xl:flex ">
            <Image
              src="/step-seven-img.png"
              alt="Icon"
              className="w-full h-[calc(100vh-90px)] object-cover object-center"
              width={614}
              height={1024}
            />
          </div>
        </div>
      </div>

    </div>
  );
}
