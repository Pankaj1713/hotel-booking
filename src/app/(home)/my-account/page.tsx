"use client";
import Image from "next/image";
import Link from "next/link";

const MyAccount = () => {
  return (
    <div>
      <div className="container mx-auto">
        <div className="mt-8 mb-16">
          <section>
            <h6 className="flex text-[24px] font-semibold mb-3.5">
              My Account
            </h6>
            <p className="flex text-lg mb-6 gap-3 items-center">
              John Doe{" "}
              <span className="inline-block w-1 h-1 bg-[#353535] rounded-full"></span>
              <a
                href="javascript:"
                className="flex items-center underline gap-1.5"
              >
                <Image
                  src="/rating-star.svg"
                  alt="Icon"
                  width={21}
                  height={20}
                />
                <span>4.5 (150)</span>
              </a>
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <Link
                href="personal-info"
                className="rounded-[16px] block border border-color p-8 gap-10 cursor-pointer transition-colors duration-300 ease-in-out hover:bg-gray-100"
              >
                <div className="flex justify-between items-center">
                  <div className="flex flex-1 items-center gap-2.5">
                    <div>
                      <Image
                        src="personal-info.svg"
                        alt="Icon"
                        width={47}
                        height={47}
                      />
                    </div>
                    <h5 className="text-[20px] font-bold">Personal Info</h5>
                  </div>
                  <div>
                    <Image
                      src="/chevron-arrow-blue-right.svg"
                      alt="Icon"
                      width={8}
                      height={12}
                    />
                  </div>
                </div>
                <p className="mt-3">
                  Provide personal details and how we can reach you.
                </p>
              </Link>

              <Link
                href="/login-security"
                className="rounded-[16px] block border border-color p-8 gap-10 cursor-pointer transition-colors duration-300 ease-in-out hover:bg-gray-100"
              >
                <div className="flex justify-between items-center">
                  <div className="flex flex-1 items-center gap-2.5">
                    <div>
                      <Image
                        src="/login-security.svg"
                        alt="Icon"
                        width={47}
                        height={47}
                      />
                    </div>
                    <h5 className="text-[20px] font-bold">Login & Security</h5>
                  </div>
                  <div>
                    <Image
                      src="/chevron-arrow-blue-right.svg"
                      alt="Icon"
                      width={8}
                      height={12}
                    />
                  </div>
                </div>
                <p className="mt-3">
                  Update your password and secure your account
                </p>
              </Link>

              <Link
                href="/notification-settings"
                className="rounded-[16px] block border border-color p-8 gap-10 cursor-pointer transition-colors duration-300 ease-in-out hover:bg-gray-100"
              >
                <div className="flex justify-between items-center">
                  <div className="flex flex-1 items-center gap-2.5">
                    <div>
                      <Image
                        src="/notification.svg"
                        alt="Icon"
                        width={47}
                        height={47}
                      />
                    </div>
                    <h5 className="text-[20px] font-bold">Notification</h5>
                  </div>
                  <div>
                    <Image
                      src="/chevron-arrow-blue-right.svg"
                      alt="Icon"
                      width={8}
                      height={12}
                    />
                  </div>
                </div>
                <p className="mt-3">
                  Manage your email, SMS, and push notifications.
                </p>
              </Link>

              <Link
                href="/payments"
                className="rounded-[16px] block border border-color p-8 gap-10 cursor-pointer transition-colors duration-300 ease-in-out hover:bg-gray-100"
              >
                <div className="flex justify-between items-center">
                  <div className="flex flex-1 items-center gap-2.5">
                    <div>
                      <Image
                        src="/payments.svg"
                        alt="Icon"
                        width={47}
                        height={47}
                      />
                    </div>
                    <h5 className="text-[20px] font-bold">Payments</h5>
                  </div>
                  <div>
                    <Image
                      src="/chevron-arrow-blue-right.svg"
                      alt="Icon"
                      width={8}
                      height={12}
                    />
                  </div>
                </div>
                <p className="mt-3">Keep track of all your payments.</p>
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default MyAccount;
