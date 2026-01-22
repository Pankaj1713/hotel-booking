"use client";
import Image from "next/image";
import Link from "next/link";

const HostNotificationSetitings = () => {
  return (
    <div>
      <div className="container mx-auto">
        <div className="mt-6 mb-16">
          <div className="mb-4">
            <Link
              href="/dashboard/host-my-account"
              className="w-[32px] h-[32px] inline-flex justify-center items-center rounded-full transition-colors duration-300 ease-in-out hover:bg-gray-200"
            >
              <Image
                src="/chevron-arrow-black-left.svg"
                alt="Icon"
                width={10}
                height={17}
              />
            </Link>
          </div>
          <div>
            <h6 className="text-[24px] font-semibold">Notification</h6>
          </div>
          <section className="mt-8">
            <div className="border-color-2 border p-[20px] rounded-[12px]">
              <div className="mb-5">
                <label className="text-base font-semibold mb-1 block">
                  Travel tips and offers
                </label>
                <p className="text-sm light-text-color">
                  Inspire your next trip with personalised recommendations and
                  special offers.
                </p>
              </div>
              <div className="space-y-3">
                <div className="border-color-2 border p-[16px] rounded-[9px] flex justify-between items-center gap-6">
                  <div>
                    <h6 className="font-semibold text-base">
                      Inspiration and offers
                    </h6>
                    <p className="text-sm light-text-color mt-1">On: Email</p>
                  </div>
                  <div>
                    <a
                      className="font-semibold underline transition-colors duration-300 ease-in-out hover:no-underline"
                      href="javascript://"
                    >
                      Edit
                    </a>
                  </div>
                </div>
                <div className="border-color-2 border p-[16px] rounded-[9px] flex justify-between items-center gap-6">
                  <div>
                    <h6 className="font-semibold text-base">Trip planning</h6>
                    <p className="text-sm light-text-color mt-1">On: Email</p>
                  </div>
                  <div>
                    <a
                      className="font-semibold underline transition-colors duration-300 ease-in-out hover:no-underline"
                      href="javascript://"
                    >
                      Edit
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="mt-6">
            <div className="border-color-2 border p-[20px] rounded-[12px]">
              <div className="mb-5">
                <label className="text-base font-semibold mb-1 block">
                  Lebnon Rental updates
                </label>
                <p className="text-sm light-text-color">
                  Stay up to date on the latest news from Lebnon Rental, and let
                  us know how we can improve.
                </p>
              </div>
              <div className="space-y-3">
                <div className="border-color-2 border p-[16px] rounded-[9px] flex justify-between items-center gap-6">
                  <div>
                    <h6 className="font-semibold text-base">
                      News and programmes
                    </h6>
                    <p className="text-sm light-text-color mt-1">On: Email</p>
                  </div>
                  <div>
                    <a
                      className="font-semibold underline transition-colors duration-300 ease-in-out hover:no-underline"
                      href="javascript://"
                    >
                      Edit
                    </a>
                  </div>
                </div>
                <div className="border-color-2 border p-[16px] rounded-[9px] flex justify-between items-center gap-6">
                  <div>
                    <h6 className="font-semibold text-base">Feedback</h6>
                    <p className="text-sm light-text-color mt-1">On: Email</p>
                  </div>
                  <div>
                    <a
                      className="font-semibold underline transition-colors duration-300 ease-in-out hover:no-underline"
                      href="javascript://"
                    >
                      Edit
                    </a>
                  </div>
                </div>
                <div className="border-color-2 border p-[16px] rounded-[9px] flex justify-between items-center gap-6">
                  <div>
                    <h6 className="font-semibold text-base">
                      Travel regulations
                    </h6>
                    <p className="text-sm light-text-color mt-1">On: Email</p>
                  </div>
                  <div>
                    <a
                      className="font-semibold underline transition-colors duration-300 ease-in-out hover:no-underline"
                      href="javascript://"
                    >
                      Edit
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="mt-6">
            <div className="border-color-2 border p-[20px] rounded-[12px]">
              <div className="mb-5">
                <label className="text-base font-semibold mb-1 block">
                  Account activity and policies
                </label>
                <p className="text-sm light-text-color">
                  Confirm your booking and account activity, and learn about
                  important Lebnon Rental policies.
                </p>
              </div>
              <div className="space-y-3">
                <div className="border-color-2 border p-[16px] rounded-[9px] flex justify-between items-center gap-6">
                  <div>
                    <h6 className="font-semibold text-base">
                      Account activity
                    </h6>
                    <p className="text-sm light-text-color mt-1">On: Email</p>
                  </div>
                  <div>
                    <a
                      className="font-semibold underline transition-colors duration-300 ease-in-out hover:no-underline"
                      href="javascript://"
                    >
                      Edit
                    </a>
                  </div>
                </div>
                <div className="border-color-2 border p-[16px] rounded-[9px] flex justify-between items-center gap-6">
                  <div>
                    <h6 className="font-semibold text-base">
                      Listing activity
                    </h6>
                    <p className="text-sm light-text-color mt-1">On: Email</p>
                  </div>
                  <div>
                    <a
                      className="font-semibold underline transition-colors duration-300 ease-in-out hover:no-underline"
                      href="javascript://"
                    >
                      Edit
                    </a>
                  </div>
                </div>
                <div className="border-color-2 border p-[16px] rounded-[9px] flex justify-between items-center gap-6">
                  <div>
                    <h6 className="font-semibold text-base">Guest policies</h6>
                    <p className="text-sm light-text-color mt-1">On: Email</p>
                  </div>
                  <div>
                    <a
                      className="font-semibold underline transition-colors duration-300 ease-in-out hover:no-underline"
                      href="javascript://"
                    >
                      Edit
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="mt-6">
            <div className="border-color-2 border p-[20px] rounded-[12px]">
              <div className="mb-5">
                <label className="text-base font-semibold mb-1 block">
                  Reminders
                </label>
                <p className="text-sm light-text-color">
                  Get important reminders about your reservations, listings, and
                  account activity.
                </p>
              </div>
              <div>
                <div className="border-color-2 border p-[16px] rounded-[9px] flex justify-between items-center gap-6">
                  <div>
                    <h6 className="font-semibold text-base">Reminders</h6>
                    <p className="text-sm light-text-color mt-1">On: Email</p>
                  </div>
                  <div>
                    <a
                      className="font-semibold underline transition-colors duration-300 ease-in-out hover:no-underline"
                      href="javascript://"
                    >
                      Edit
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="mt-6">
            <div className="border-color-2 border p-[20px] rounded-[12px]">
              <div className="mb-5">
                <label className="text-base font-semibold mb-1 block">
                  Host Messages
                </label>
                <p className="text-sm light-text-color">
                  Keep in touch with your Host or guests before and during your
                  trip.
                </p>
              </div>
              <div>
                <div className="border-color-2 border p-[16px] rounded-[9px] flex justify-between items-center gap-6">
                  <div>
                    <h6 className="font-semibold text-base">Messages</h6>
                    <p className="text-sm light-text-color mt-1">On: Email</p>
                  </div>
                  <div>
                    <a
                      className="font-semibold underline transition-colors duration-300 ease-in-out hover:no-underline"
                      href="javascript://"
                    >
                      Edit
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default HostNotificationSetitings;
