"use client";
import Link from "next/link";
import Image from "next/image";
import { useSelector } from "react-redux";

const HostMyAccount = () => {
  const userData = useSelector((state: any) => state?.auth?.user);

  return (
    <div>
      <div className="container mx-auto">
        <div className="mt-8 mb-16">
          <section>
            <div className="mb-8">
              <h6 className="text-[24px] font-semibold mb-3.5">My Account</h6>
              <p className="light-text-color">
                {userData?.name}, {userData?.email}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <Link
                href="/dashboard/host-personal-info"
                className="rounded-[16px] block border border-color p-8 gap-10 cursor-pointer transition-colors duration-300 ease-in-out hover:bg-gray-100"
              >
                <div className="flex justify-between items-center">
                  <div className="flex flex-1 items-center gap-2.5">
                    <div>
                      <Image
                        src="/personal-info.svg"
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
                href="/dashboard/host-login-security"
                className="rounded-[16px] block border border-color p-8 gap-10 cursor-pointer transition-colors duration-300 ease-in-out hover:bg-gray-100"
              >
                <div className="flex justify-between items-center">
                  <div className="flex flex-1 items-center gap-2.5">
                    <div>
                      <Image
                        src="/login-security.png"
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
            </div>
            <Link
              href="/dashboard/host-notification-settings"
              className="mt-5 rounded-[16px] block border border-color p-8 gap-10 cursor-pointer transition-colors duration-300 ease-in-out hover:bg-gray-100"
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
          </section>
        </div>
      </div>
    </div>
  );
};

export default HostMyAccount;
