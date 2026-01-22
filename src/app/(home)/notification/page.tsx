"use client";
import Image from "next/image";

const Notification = () => {
  return (
    <div>
      <div className="container mx-auto mt-6 mb-16">
        <h5 className="text-[24px] font-semibold mb-12">Notifications</h5>

        <div className="flex flex-col lg:flex-row  items-center gap-12">
          {/* left side start  */}
          <div className="flex-1">
            <div className="flex justify-between border-b-1 border-color-2 pb-4 mb-4">
              <div>
                <h6 className="text-base font-semibold">
                  Etiam rhoncus eros nec laoreet auctor.
                </h6>
                <p className="text-sm">
                  Nam vel venenatis nisi. Aliquam ac turpis purus. Nam nec
                  tempus purus, sed tempor nisi. Pellentesque nisl lorem,
                  gravida commodo eleifend sed, congue sed eros.
                </p>
              </div>
              <div>
                <p className="text-xs whitespace-nowrap">12:00 PM</p>
              </div>
            </div>

            <div className="flex justify-between border-b-1 border-color-2 pb-4 mb-4">
              <div>
                <h6 className="text-base font-semibold">
                  Etiam rhoncus eros nec laoreet auctor.
                </h6>
                <p className="text-sm">
                  Nam vel venenatis nisi. Aliquam ac turpis purus. Nam nec
                  tempus purus, sed tempor nisi. Pellentesque nisl lorem,
                  gravida commodo eleifend sed, congue sed eros.
                </p>
              </div>
              <div>
                <p className="text-xs whitespace-nowrap">12:00 PM</p>
              </div>
            </div>

            <div className="flex justify-between border-b-1 border-color-2 pb-4 mb-4">
              <div>
                <h6 className="text-base font-semibold">
                  Etiam rhoncus eros nec laoreet auctor.
                </h6>
                <p className="text-sm">
                  Nam vel venenatis nisi. Aliquam ac turpis purus. Nam nec
                  tempus purus, sed tempor nisi. Pellentesque nisl lorem,
                  gravida commodo eleifend sed, congue sed eros.
                </p>
              </div>
              <div>
                <p className="text-xs whitespace-nowrap">12:00 PM</p>
              </div>
            </div>

            <div className="flex justify-between border-b-1 border-color-2 pb-4 mb-4">
              <div>
                <h6 className="text-base font-semibold">
                  Etiam rhoncus eros nec laoreet auctor.
                </h6>
                <p className="text-sm">
                  Nam vel venenatis nisi. Aliquam ac turpis purus. Nam nec
                  tempus purus, sed tempor nisi. Pellentesque nisl lorem,
                  gravida commodo eleifend sed, congue sed eros.
                </p>
              </div>
              <div>
                <p className="text-xs whitespace-nowrap">12:00 PM</p>
              </div>
            </div>

            <div className="flex justify-between border-b-1 border-color-2 pb-4 mb-4">
              <div>
                <h6 className="text-base font-semibold">
                  Etiam rhoncus eros nec laoreet auctor.
                </h6>
                <p className="text-sm">
                  Nam vel venenatis nisi. Aliquam ac turpis purus. Nam nec
                  tempus purus, sed tempor nisi. Pellentesque nisl lorem,
                  gravida commodo eleifend sed, congue sed eros.
                </p>
              </div>
              <div>
                <p className="text-xs whitespace-nowrap">12:00 PM</p>
              </div>
            </div>

            <div className="flex justify-between border-b-1 border-color-2 pb-4 mb-4">
              <div>
                <h6 className="text-base font-semibold">
                  Etiam rhoncus eros nec laoreet auctor.
                </h6>
                <p className="text-sm">
                  Nam vel venenatis nisi. Aliquam ac turpis purus. Nam nec
                  tempus purus, sed tempor nisi. Pellentesque nisl lorem,
                  gravida commodo eleifend sed, congue sed eros.
                </p>
              </div>
              <div>
                <p className="text-xs whitespace-nowrap">12:00 PM</p>
              </div>
            </div>

            <div className="flex justify-between border-b-1 border-color-2 pb-4 mb-4">
              <div>
                <h6 className="text-base font-semibold">
                  Etiam rhoncus eros nec laoreet auctor.
                </h6>
                <p className="text-sm">
                  Nam vel venenatis nisi. Aliquam ac turpis purus. Nam nec
                  tempus purus, sed tempor nisi. Pellentesque nisl lorem,
                  gravida commodo eleifend sed, congue sed eros.
                </p>
              </div>
              <div>
                <p className="text-xs whitespace-nowrap">12:00 PM</p>
              </div>
            </div>

            <div className="flex justify-between border-b-1 border-color-2 pb-4 mb-4">
              <div>
                <h6 className="text-base font-semibold">
                  Etiam rhoncus eros nec laoreet auctor.
                </h6>
                <p className="text-sm">
                  Nam vel venenatis nisi. Aliquam ac turpis purus. Nam nec
                  tempus purus, sed tempor nisi. Pellentesque nisl lorem,
                  gravida commodo eleifend sed, congue sed eros.
                </p>
              </div>
              <div>
                <p className="text-xs whitespace-nowrap">12:00 PM</p>
              </div>
            </div>
          </div>
          {/* left side end  */}
          {/* right side start */}
          <div>
            <div className="hidden lg:flex justify-center items-center bg-[#073A56] p-[82px] rounded-[24px]">
              <Image
                className="w-[266px] h-[266px]"
                src="/notification-white-icon.svg"
                alt="Icon"
                width={266}
                height={266}
              />
            </div>
          </div>
          {/* right side end */}
        </div>
      </div>
    </div>
  );
};

export default Notification;
