"use client";
import Image from "next/image";

const AboutUs = () => {
  return (
    <div>
      <div className="container mx-auto mt-6 mb-16">
        <p className="text-[#073A56] text-center mb-4">About Us</p>
        <div>
          <h2 className="text-[32px] font-semibold max-w-[620px] mx-auto text-center">
            Make the hosting & booking of vacation rentals free of
            doubt and full of joy.
          </h2>
          <div className="flex justify-center mt-8">
            <Image
              className="rounded-[16px] w-full h-[420px] object-cover object-center"
              src="/about-us-main-img.png"
              alt="Icon"
              width={1200}
              height={420}
            />
          </div>
          <p className="font-semibold leading-5 max-w-[846px] mx-auto mt-6 text-center">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam
            semper arcu ligula, et tempus urna tincidunt ac. Vivamus at auctor
            nunc. Sed tincidunt elit eget egestas auctor. Suspendisse facilisis
            ante odio, consectetur tempus tortor laoreet quis. Nam facilisis
            mauris eu sem malesuada mollis. Fusce aliquam ornare est id cursus.
            Pellentesque rutrum nisl at lacus sollicitudin congue.
          </p>
        </div>

        <div className="flex  flex-col-reverse sm:flex-row  items-center gap-12 mt-12">
          <div className="flex-1">
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam
              semper arcu ligula, et tempus urna tincidunt ac. Vivamus at auctor
              nunc. Sed tincidunt elit eget egestas auctor. Suspendisse
              facilisis ante odio, consectetur tempus tortor laoreet quis. Nam
              facilisis mauris eu sem malesuada mollis. Fusce aliquam ornare est
              id cursus. Pellentesque rutrum nisl at lacus sollicitudin congue.
              Orci varius natoque penatibus et magnis dis parturient montes,
              nascetur ridiculus mus. Nam scelerisque vitae magna a mollis.
              Aenean velit quam, eleifend ut sem vitae, consequat lobortis
              ipsum. Curabitur porta pretium urna, vitae dignissim lacus
              vehicula et. Fusce eget felis eu dui gravida porttitor.
              Pellentesque porta est ac sem cursus, non ultrices sapien semper.
              Nunc ut est ut erat faucibus sollicitudin. Phasellus malesuada
              quam eget velit mollis, et tincidunt enim accumsan. Nulla bibendum
              purus leo, vel maximus arcu dignissim dictum. Vivamus mollis
              cursus elit vel sodales. Sed tincidunt gravida diam, vel blandit
              dui pharetra sit amet.
            </p>
            <p className="mt-5">
              Nulla viverra risus ac ipsum laoreet vehicula at vitae diam. Orci
              varius natoque penatibus et magnis dis parturient montes, nascetur
              ridiculus mus. Nullam nec luctus quam. In ornare id purus sit amet
              sagittis. Sed eget tristique eros, in eleifend urna. Praesent in
              posuere turpis. Quisque viverra efficitur mollis.
            </p>
          </div>
          <div className="flex-1">
            <Image
              className="rounded-[16px] w-full h-[500px] object-cover object-center"
              src="/aboutus-img-2.png"
              alt="Icon"
              width={630}
              height={500}
            />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-12 mt-8">
          <div className="flex-1">
            <Image
              className="rounded-[16px] w-full h-[500px] object-cover object-center"
              src="/aboutus-img-3.png"
              alt="Icon"
              width={630}
              height={500}
            />
          </div>
          <div className="flex-1">
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam
              semper arcu ligula, et tempus urna tincidunt ac. Vivamus at auctor
              nunc. Sed tincidunt elit eget egestas auctor. Suspendisse
              facilisis ante odio, consectetur tempus tortor laoreet quis. Nam
              facilisis mauris eu sem malesuada mollis. Fusce aliquam ornare est
              id cursus. Pellentesque rutrum nisl at lacus sollicitudin congue.
              Orci varius natoque penatibus et magnis dis parturient montes,
              nascetur ridiculus mus. Nam scelerisque vitae magna a mollis.
              Aenean velit quam, eleifend ut sem vitae, consequat lobortis
              ipsum. Curabitur porta pretium urna, vitae dignissim lacus
              vehicula et. Fusce eget felis eu dui gravida porttitor.
              Pellentesque porta est ac sem cursus, non ultrices sapien semper.
              Nunc ut est ut erat faucibus sollicitudin. Phasellus malesuada
              quam eget velit mollis, et tincidunt enim accumsan. Nulla bibendum
              purus leo, vel maximus arcu dignissim dictum. Vivamus mollis
              cursus elit vel sodales. Sed tincidunt gravida diam, vel blandit
              dui pharetra sit amet.
            </p>
            <p className="mt-5">
              Nulla viverra risus ac ipsum laoreet vehicula at vitae diam. Orci
              varius natoque penatibus et magnis dis parturient montes, nascetur
              ridiculus mus. Nullam nec luctus quam. In ornare id purus sit amet
              sagittis. Sed eget tristique eros, in eleifend urna. Praesent in
              posuere turpis. Quisque viverra efficitur mollis.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
