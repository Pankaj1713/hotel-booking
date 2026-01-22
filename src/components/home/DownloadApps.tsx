import Image from "next/image";
import Link from "next/link";
const DownloadApps = () => (
  <div className="flex flex-col lg:flex-row items-center gray-bg-color-1 rounded-[24px] p-6 lg:p-12 gap-8">
    <div className="flex-1">
      <h6 className="primary-text-color text-base font-bold">
        OUR APP. YOUR VACATION
      </h6>
      <h4 className="text-[40px] font-medium leading-[1.2] max-w-[715px] mt-4">
        Easy access to everything you need for a seamless stay
      </h4>
      <div className="mt-4">
        <Image
          src="/qr-code.png"
          className="w-[256px]"
          alt="Icon"
          width={256}
          height={256}
        />
      </div>
      <div className="mt-4 flex gap-2">
        <div>
          <Link href="#">
            <Image src="/app-store.png" alt="Icon" width={168} height={56} />
          </Link>
        </div>
        <div>
          <Link href="#">
            <Image src="/google-play.png" alt="Icon" width={189} height={56} />
          </Link>
        </div>
      </div>
    </div>

    <div className="flex">
      <div>
        <Image src="/mob-frames.png" alt="Icon" width={413} height={551} />
      </div>
    </div>
  </div>
);
export default DownloadApps;
