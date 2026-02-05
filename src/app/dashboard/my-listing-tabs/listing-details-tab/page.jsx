"use client";
import Image from "next/image";
import Link from "next/link";

const ListingDetailTabs = ({ id, detailsData }) => {
  return (
    <section className="space-y-6">
      <div className="border-color-2 border p-[16px] rounded-[9px]  gap-6">
        <div>
          <div className="flex justify-between mb-5">
            <div>
              <h6 className="font-semibold text-base">Photos (5)</h6>
            </div>
            <div>
              <Link
                className="font-semibold underline transition-colors duration-300 ease-in-out hover:no-underline"
                href={`/become-a-host/property-photos?id=${id}&type=edit`}
              >
                Edit
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4">
            {detailsData?.photos?.length > 0 ? (
              detailsData?.photos?.map((item, index) => (
                <div key={index} className="relative w-full">
                  <Image
                    src={item?.url}
                    alt={`Listing photo ${index + 1}`}
                    width={288}
                    height={136}
                    className="w-full h-[136px] object-cover rounded-[12px]"
                    loading="lazy"
                  />
                </div>
              ))
            ) : (
              <p className="light-text-color">No photos added</p>
            )}
          </div>
        </div>
      </div>
      <div className="border-color-2 border p-[18px] rounded-[9px] gap-6">
        <div>
          <div className="flex justify-between mb-5">
            <div>
              <h6 className="font-semibold text-base">Listing Title</h6>
            </div>
            <div>
              <Link
                className="font-semibold underline transition-colors duration-300 ease-in-out hover:no-underline"
                href={`/become-a-host/create-title?id=${id}&type=edit`}
              >
                Edit
              </Link>
            </div>
          </div>
          <p className="light-text-color">{detailsData?.title || "N/A"}</p>
        </div>
      </div>
      <div className="border-color-2 border p-[18px] rounded-[9px] gap-6">
        <div>
          <div className="flex justify-between mb-5">
            <div>
              <h6 className="font-semibold text-base">Listing Description</h6>
            </div>
            <div>
              <Link
                className="font-semibold underline transition-colors duration-300 ease-in-out hover:no-underline"
                href={`/become-a-host/create-title?id=${id}&type=edit`}
              >
                Edit
              </Link>
            </div>
          </div>
          <p className="light-text-color font-light leading-6">
            {detailsData?.description || "N/A"}
          </p>
        </div>
      </div>
      <div className="border-color-2 border p-[18px] rounded-[9px] gap-6">
        <div>
          <div className="flex justify-between mb-5">
            <div>
              <h6 className="font-semibold text-base">Amenities</h6>
            </div>
            <div>
              <Link
                className="font-semibold underline transition-colors duration-300 ease-in-out hover:no-underline"
                href={`/become-a-host/amenities?id=${id}&type=edit`}
              >
                Edit
              </Link>
            </div>
          </div>
          <div className="flex flex-wrap justify-center lg:justify-start gap-10">
            {detailsData?.amenities &&
              Object.entries(detailsData.amenities).map(([category, items]) => (
                <div key={category} className="space-y-4 flex-1 min-w-[180px]">
                  {items?.map((item) => (
                    <p key={item} className="light-text-color">
                      {item}
                    </p>
                  ))}
                </div>
              ))}
          </div>
        </div>
      </div>
      <div className="border-color-2 border p-[18px] rounded-[9px] gap-6">
        <div>
          <div className="flex justify-between mb-5">
            <div>
              <h6 className="font-semibold text-base">Safety Equipments</h6>
            </div>
            <div>
              <Link
                className="font-semibold underline transition-colors duration-300 ease-in-out hover:no-underline"
                href={`/become-a-host/few-questions?id=${id}&type=edit`}
              >
                Edit
              </Link>
            </div>
          </div>
          <div className="flex gap-10">
            <div className="space-y-4 flex-1">
              {/* Security Camera */}
              <p className="light-text-color">
                {detailsData?.isSecurityCamera
                  ? "Security camera"
                  : "No security cameras"}
              </p>

              {/* Weapons */}
              <p className="light-text-color">
                {detailsData?.isWeapon ? "Weapon" : "No weapons allowed"}
              </p>

              {/* Dangerous Animals */}
              <p className="light-text-color">
                {detailsData?.isDangerousAnimal
                  ? "Dangerous animals"
                  : "No dangerous animals allowed"}
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="border-color-2 border p-[18px] rounded-[9px] gap-6">
        <div>
          <div className="flex justify-between mb-5">
            <div>
              <h6 className="font-semibold text-base">Address</h6>
            </div>
            <div>
              <Link
                className="font-semibold underline transition-colors duration-300 ease-in-out hover:no-underline"
                href={`/become-a-host/address?id=${id}&type=edit`}
              >
                Edit
              </Link>
            </div>
          </div>
          <p className="light-text-color">
            {[
              detailsData?.address?.flatOrSuite,
              detailsData?.address?.street,
              detailsData?.address?.city,
              detailsData?.address?.state,
              detailsData?.address?.postalCode,
              detailsData?.address?.country,
            ]
              .filter(Boolean)
              .join(", ")}
          </p>
        </div>
      </div>
      <div className="border-color-2 border p-[18px] rounded-[9px] gap-6">
        <div>
          <div className="flex justify-between mb-5">
            <div>
              <h6 className="font-semibold text-base">Property Type</h6>
            </div>
            <div>
              <Link
                className="font-semibold underline transition-colors duration-300 ease-in-out hover:no-underline"
                href={`/become-a-host/property-type?id=${id}&type=edit`}
              >
                Edit
              </Link>
            </div>
          </div>
          <p className="light-text-color">{detailsData?.placeCategory}</p>
        </div>
      </div>
      <div className="border-color-2 border p-[18px] rounded-[9px] gap-6">
        <div>
          <div className="flex justify-between mb-5">
            <div>
              <h6 className="font-semibold text-base">Guests & Rooms</h6>
            </div>
            <div>
              <Link
                className="font-semibold underline transition-colors duration-300 ease-in-out hover:no-underline"
                href={`/become-a-host/rooms-and-guests?id=${id}&type=edit`}
              >
                Edit
              </Link>
            </div>
          </div>
          <div className="flex gap-10">
            <div className="space-y-4 flex-1">
              <p className="light-text-color">
                Number of guests:- {detailsData?.guestCapacity}
              </p>
              <p className="light-text-color">
                Number of bedrooms:- {detailsData?.bedrooms}
              </p>
              <p className="light-text-color">
                Number of beds:- {detailsData?.bedrooms}
              </p>
              <p className="light-text-color">
                Bathrooms:- {detailsData?.bathrooms}
              </p>
              <p className="light-text-color">
                Nannies/Drivers Room:- {detailsData?.nanniesOrDriversRoom}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ListingDetailTabs;
