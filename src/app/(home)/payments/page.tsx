"use client";
import Image from "next/image";
import Link from "next/link";

const Payments = () => {
  return (
    <div>
      <div className="container mx-auto">
        <div className="mt-6 mb-16">
          <div className="mb-4">
            <Link
              className="w-[32px] h-[32px] inline-flex justify-center items-center rounded-full transition-colors duration-300 ease-in-out hover:bg-gray-400"
              href="/my-account"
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
            <h6 className="text-[24px] font-semibold">Payments</h6>
          </div>
          <section className="mt-8">
            <div className="border-color-2 border p-[20px] rounded-[12px]">
              <div className="flex flex-col sm:flex-row gap-5 justify-between items-center mb-5">
                <div className="flex-1">
                  <label className="text-base font-semibold mb-1 block">
                    Saved cards
                  </label>
                  <p className="text-sm light-text-color">
                    Inspire your next trip with personalised recommendations and
                    special offers.
                  </p>
                </div>
                <div>
                  <a
                    className="font-semibold underline transition-colors duration-300 ease-in-out hover:no-underline"
                    href="javascript://"
                  >
                    Add New Card
                  </a>
                </div>
              </div>

              <div className="border-color-2 border p-[16px] rounded-[9px] flex justify-between items-center gap-6">
                <div>
                  <h6 className="font-semibold text-base">
                    Bank Name Debit Card
                  </h6>
                  <p className="text-sm light-text-color mt-1">
                    **** **** **** 5897
                  </p>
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
          </section>
          <section className="mt-6">
            <div className="border-color-2 border p-[20px] rounded-[12px]">
              <div className="mb-5">
                <label className="text-base font-semibold mb-1 block">
                  Transaction history
                </label>
                <p className="text-sm light-text-color">
                  View your booking payments
                </p>
              </div>

              <div className="border-color-2 border px-[16px] rounded-[9px] flex justify-between items-center gap-6">
                <div className="overflow-x-auto w-full">
                  <table className="w-full min-w-[640px]">
                    <tr>
                      <th className="font-medium text-base text-start py-4">
                        Sr. no.
                      </th>
                      <th className="font-medium text-base text-start py-4">
                        Booking id
                      </th>
                      <th className="font-medium text-base text-start py-4">
                        Hotel name
                      </th>
                      <th className="font-medium text-base text-start py-4">
                        Price
                      </th>
                      <th className="font-medium text-base text-start py-4 w-13">
                        Action
                      </th>
                    </tr>
                    <tr className="border-t-1 border-color-2">
                      <td className="text-sm light-text-color py-4">01.</td>
                      <td className="text-sm light-text-color py-4">#12345.</td>
                      <td className="text-sm light-text-color py-4">
                        River Side View
                      </td>
                      <td className="text-sm light-text-color py-4">$100</td>
                      <td className="text-sm light-text-color py-4">
                        <a
                          className="w-[22px] h-[22px] inline-flex justify-center items-center rounded-full bg-[#073A56] transition-colors duration-300 ease-in-out hover:bg-gray-400"
                          href="javscript://"
                        >
                          <Image
                            src="/eye-white-icon.svg"
                            alt="Icon"
                            width={14}
                            height={12}
                          />
                        </a>
                      </td>
                    </tr>
                    <tr className="border-t-1 border-color-2">
                      <td className="text-sm light-text-color py-4">01.</td>
                      <td className="text-sm light-text-color py-4">#12345.</td>
                      <td className="text-sm light-text-color py-4">
                        River Side View
                      </td>
                      <td className="text-sm light-text-color py-4">$100</td>
                      <td className="text-sm light-text-color py-4">
                        <a
                          className="w-[22px] h-[22px] inline-flex justify-center items-center rounded-full bg-[#073A56] transition-colors duration-300 ease-in-out hover:bg-gray-400"
                          href="javscript://"
                        >
                          <Image
                            src="/eye-white-icon.svg"
                            alt="Icon"
                            width={14}
                            height={12}
                          />
                        </a>
                      </td>
                    </tr>
                    <tr className="border-t-1 border-color-2">
                      <td className="text-sm light-text-color py-4">01.</td>
                      <td className="text-sm light-text-color py-4">#12345.</td>
                      <td className="text-sm light-text-color py-4">
                        River Side View
                      </td>
                      <td className="text-sm light-text-color py-4">$100</td>
                      <td className="text-sm light-text-color py-4">
                        <a
                          className="w-[22px] h-[22px] inline-flex justify-center items-center rounded-full bg-[#073A56] transition-colors duration-300 ease-in-out hover:bg-gray-400"
                          href="javscript://"
                        >
                          <Image
                            src="/eye-white-icon.svg"
                            alt="Icon"
                            width={14}
                            height={12}
                          />
                        </a>
                      </td>
                    </tr>
                  </table>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Payments;
