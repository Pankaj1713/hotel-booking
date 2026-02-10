"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import Image from "next/image";
import Link from "next/link";
import { useSelector } from "react-redux";
import { User } from "lucide-react";

import CreateWishlistModal from "@/components/modal/createWishlist";
import FlagModal from "@/components/modal/flag";
import Calendar from "@/components/ui/Calendar";
import CounterRow from "@/components/ui/CounterRow";
import Button from "@/components/ui/Button";
import { pluralize, useActiveSection, useOutsideClick } from "@/utils/utils";
import { Popover } from "@/components/ui/Popover";

export interface PropertyData {
  _id: string;
  title: string;
  description: string;
  basePrice: number;
  perNightPrice: number;
  placeType: string;
  placeCategory: string;
  guestCapacity: number;
  bedrooms: number;
  beds: number;
  bathrooms: number;
  user: string;
  address: {
    street: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  location: {
    type: string;
    coordinates: [number, number];
  };
  photos: {
    _id: string;
    url: string;
    type: string;
  }[];
  amenities: {
    standoutAmenities: string[];
    guestFavorites: string[];
    safetyItems: string[];
  };
  checkInTime: { fromTime: string; toTime: string };
  checkOutTime: { fromTime: string; toTime: string };
  rating: number;
  reviewCount: number;
}

interface DetailsProps {
  hotelId: string;
  initialData?: PropertyData;
}

const SECTIONS = [
  "photos",
  "overview",
  "amenities",
  "calendar",
  "location",
  "reviews",
  "shorts",
] as const;

type DemoDates = {
  checkIn: Date | null;
  checkOut: Date | null;
};

type Guests = {
  rooms: number;
  adults: number;
  children: number;
};

const Icon: React.FC<{
  src: string;
  alt?: string;
  w?: number;
  h?: number;
  className?: string;
}> = ({ src, alt = "", w = 20, h = 20, className }) => (
  <Image src={src} alt={alt} width={w} height={h} className={className} />
);

const PhotoGrid: React.FC<{ photos: PropertyData["photos"] }> = React.memo(
  ({ photos }) => {
    const mainPhoto = photos?.[0]?.url || "/placeholder-house.jpg";
    const sidePhotos = photos?.slice(1, 5) || [];

    return (
      <section id="photos" className="photos">
        <div className="flex gap-1 sm:gap-4 h-[200px] sm:h-[542px]">
          <div className="flex-1 h-full">
            <div className="card h-full relative">
              <Image
                className="rounded-tl-[16px] rounded-bl-[16px] object-cover"
                src={mainPhoto}
                alt="Main photo"
                fill
                priority
              />
            </div>
          </div>
          <div className="flex-1 h-full hidden md:block">
            <div className="grid grid-cols-2 grid-rows-2 gap-1 sm:gap-4 h-full">
              {[...Array(4)].map((_, i) => {
                const imgUrl = sidePhotos[i]?.url || "/placeholder-room.jpg";
                return (
                  <div key={i} className="card relative h-full w-full">
                    <Image
                      className={[
                        "object-cover",
                        i === 1 && "rounded-tr-[16px]",
                        i === 3 && "rounded-br-[16px]",
                      ]
                        .filter(Boolean)
                        .join(" ")}
                      src={imgUrl}
                      alt={`Photo ${i + 1}`}
                      fill
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    );
  }
);
PhotoGrid.displayName = "PhotoGrid";

const HostRow: React.FC = React.memo(() => (
  <div className="flex flex-1 gap-2">
    <div className="relative w-[70px] h-[70px]">
      <Image
        className="rounded-full object-cover"
        src="/profile.png"
        alt="Host avatar"
        fill
      />
    </div>
    <div>
      <p className="text-base light-text-color">Hosted by</p>
      <h6 className="text-lg font-semibold">Property Host</h6>
      <p className="text-sm font-semibold light-text-color">Joined recently</p>
    </div>
  </div>
));
HostRow.displayName = "HostRow";

const AmenitiesBlock: React.FC<{
  amenities: PropertyData["amenities"];
  checkIn: PropertyData["checkInTime"];
  checkOut: PropertyData["checkOutTime"];
}> = React.memo(({ amenities, checkIn, checkOut }) => {
  const displayAmenities = [
    ...(amenities?.guestFavorites || []),
    ...(amenities?.standoutAmenities || []),
  ];

  // Helper to map amenity name to icon file
  const getAmenityIcon = (name: string) => {
    const lowerName = name.toLowerCase();
    if (lowerName.includes("wifi")) return "/wifi-black-icon.svg";
    if (lowerName.includes("kitchen")) return "/kitchen-black-icon.svg";
    if (lowerName.includes("pool")) return "/pool-black-icon.svg";
    if (lowerName.includes("tv") || lowerName.includes("television"))
      return "/tv-black-icon.svg";
    if (lowerName.includes("machine") || lowerName.includes("washer"))
      return "/machine-black-icon.svg";
    if (lowerName.includes("bbq") || lowerName.includes("barbecue"))
      return "/bbq-black-icon.svg";
    if (lowerName.includes("smoke")) return "/smoke-black-icon.svg";
    if (lowerName.includes("pet")) return "/foot-black-icon.svg";

    return "/star-icon.svg";
  };

  return (
    <section id="amenities">
      <h6 className="text-[20px] font-bold mb-6">Amenities</h6>
      <div className="grid grid-cols-2 gap-y-4 gap-x-9 pl-4">
        {displayAmenities.length > 0 ? (
          displayAmenities.map((item, idx) => (
            <div key={idx} className="flex items-center gap-3 capitalize">
              <Icon src={getAmenityIcon(item)} w={17} h={17} /> <p>{item}</p>
            </div>
          ))
        ) : (
          <p className="text-gray-500">No specific amenities listed.</p>
        )}
      </div>

      <div className="mt-8">
        <button className="text-base font-semibold underline flex gap-3 items-center hover:no-underline">
          Show All Amenities
          <Icon src="/arrow-down-black-icon.svg" w={12} h={9} />
        </button>
      </div>

      <div className="border-t-1 border-color-2 mt-4 mb-7"></div>

      <div className="space-y-5">
        <div className="flex items-center gap-4">
          <Icon src="/checkin-black-icon.svg" w={21} h={20} />
          <div>
            <p className="font-bold">Check-in</p>
            <p className="text-sm light-text-color mt-1.5">
              {checkIn?.fromTime || "15:00"} - {checkIn?.toTime || "18:00"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Icon src="/checkout-black-icon.svg" w={21} h={20} />
          <div>
            <p className="font-bold">Check-out</p>
            <p className="text-sm light-text-color mt-1.5">
              {checkOut?.fromTime || "08:00"} - {checkOut?.toTime || "11:00"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Icon src="/cancel-black-icon.svg" w={17} h={20} />
          <div>
            <p className="font-bold">Cancellation</p>
            <p className="text-sm light-text-color mt-1.5">
              Full refund before 24 hours.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
});
AmenitiesBlock.displayName = "AmenitiesBlock";

const ReviewCard: React.FC<{
  name: string;
  dateLabel: string;
  text: string;
}> = ({ name, dateLabel, text }) => (
  <div className="rounded-[16px] border border-color p-8 gap-10">
    <div className="flex items-center gap-3">
      <Image
        className="rounded-full"
        src="/profile.png"
        alt="Reviewer"
        width={40}
        height={40}
      />
      <div>
        <h6>{name}</h6>
        <div className="flex items-center gap-2.5">
          <div className="flex gap-1 mt-1">
            {[...Array(5)].map((_, j) => (
              <span key={j}>
                <Image
                  src="/rating-star.svg"
                  alt="star"
                  width={18}
                  height={18}
                />
              </span>
            ))}
          </div>
          <p className="text-sm pt-1">{dateLabel}</p>
        </div>
      </div>
    </div>
    <p className="light-text-color text-sm mt-4">{text}</p>
  </div>
);

const SimilarCard: React.FC = React.memo(() => (
  <div className="min-w-[300px] md:min-w-[350px] xl:min-w-[320px] card rounded-[16px] border border-color transition-shadow hover:shadow-[0_12px_24px_0_#0000001F] overflow-hidden bg-white">
    <div className="relative h-[220px]">
      <button
        aria-label="save"
        className="w-[32px] h-[32px] rounded-full bg-white absolute top-5 right-5 bg-[url('/heart-icon.svg')] bg-center bg-no-repeat bg-size-[19px] z-10"
      />
      <Image src="/product.png" alt="similar" fill className="object-cover" />
    </div>
    <div className="p-4">
      <div className="space-y-2">
        <h4 className="text-base font-semibold cursor-pointer hover:underline">
          Similar Property Title
        </h4>
        <p className="flex items-center gap-1.5">
          <Icon src="/star-icon.svg" w={16} h={16} />{" "}
          <span className="text-sm">4.5 (150)</span>
        </p>
        <p className="flex items-center gap-1.5">
          <Icon src="/location2-icon.svg" w={12} h={15} />{" "}
          <span>Beirut, Lebanon</span>
        </p>
      </div>
      <div className="flex justify-between mt-6">
        <p className="primary-text-color">
          <strong>$120</strong>/night
        </p>
        <button className="flex gap-1.5 items-center underline">
          <span>View Details</span>
          <Icon src="/arrow-right-icon.svg" w={16} h={13} />
        </button>
      </div>
    </div>
  </div>
));
SimilarCard.displayName = "SimilarCard";

const Sidebar: React.FC<{
  demoDates: DemoDates;
  guests: Guests;
  setGuests: (g: Guests) => void;
  onDateSelect: (date: Date) => void;
  onRequestToBook: () => void;
  openFlagModal: () => void;
  price: number;
}> = ({
  demoDates,
  guests,
  setGuests,
  onDateSelect,
  onRequestToBook,
  openFlagModal,
  price,
}) => {
  const checkInRef = useRef<HTMLDivElement | null>(null);
  const checkOutRef = useRef<HTMLDivElement | null>(null);
  const guestsRef = useRef<HTMLDivElement | null>(null);
  const popoverContainerRef = useRef<HTMLDivElement | null>(null);
  const [openCalendar, setOpenCalendar] = useState<
    "checkin" | "checkout" | null
  >(null);
  const [showGuests, setShowGuests] = useState(false);

  useOutsideClick(
    [checkInRef, checkOutRef, guestsRef, popoverContainerRef],
    () => {
      setShowGuests(false);
      setOpenCalendar(null);
    },
    [openCalendar, showGuests]
  );

  const handleDateSelect = (date: Date) => {
    onDateSelect(date);
  };

  useEffect(() => {
    if (demoDates.checkIn && demoDates.checkOut) {
      setOpenCalendar(null);
    }
  }, [demoDates.checkIn, demoDates.checkOut]);

  const nights = useMemo(() => {
    if (!demoDates.checkIn || !demoDates.checkOut) return 0;
    const diffTime = Math.abs(
      demoDates.checkOut.getTime() - demoDates.checkIn.getTime()
    );
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }, [demoDates]);

  const totalPrice = nights > 0 ? price * nights : price;

  return (
    <div className="w-full lg:w-[413px]">
      <div className="sticky top-28">
        <div className="w-full xl:w-[413px] p-[32px] shadow-[0px_2px_20px_0px_#0000001F] rounded-[24px] bg-white">
          <p className="text-lg mb-4">
            <strong className="text-[24px] font-semibold text-[#073A56]">
              ${totalPrice}
            </strong>{" "}
            {nights > 0 ? `for ${nights} nights` : "per night"}
          </p>
          <div className="rounded-[12px] border border-color-2 p-6">
            <div className="flex justify-between border-b-1 border-color-2 pb-4 mb-4">
              <div
                ref={checkInRef}
                className="relative flex-1 cursor-pointer"
                onClick={() => {
                  setShowGuests(false);
                  setOpenCalendar((s) => (s === "checkin" ? null : "checkin"));
                }}
              >
                <div>
                  <p className="flex gap-4 text-base font-bold">
                    Check-in <Icon src="/calender-black-icon-2.svg" />
                  </p>
                  <p className="text-base mt-2.5">
                    {demoDates.checkIn
                      ? demoDates.checkIn.toLocaleDateString("en-GB")
                      : "Add Date"}
                  </p>
                </div>
              </div>
              <div
                ref={checkOutRef}
                className="relative flex-1 cursor-pointer border-l pl-4"
                onClick={() => {
                  setShowGuests(false);
                  setOpenCalendar((s) =>
                    s === "checkout" ? null : "checkout"
                  );
                }}
              >
                <div>
                  <p className="flex gap-4 text-base font-bold">
                    Check-out <Icon src="/calender-black-icon-2.svg" />
                  </p>
                  <p className="text-base mt-2.5">
                    {demoDates.checkOut
                      ? demoDates.checkOut.toLocaleDateString("en-GB")
                      : "Add Date"}
                  </p>
                </div>
              </div>
            </div>
            <div ref={guestsRef} className="relative">
              <div
                onClick={() => {
                  setShowGuests((s) => !s);
                  setOpenCalendar(null);
                }}
                className="cursor-pointer"
              >
                <p className="text-lg font-bold">Guests</p>
                <p className="text-base mt-2">{`${pluralize(
                  guests.rooms,
                  "Room"
                )}, ${pluralize(guests.adults, "Adult")}, ${pluralize(
                  guests.children,
                  "Child"
                )}`}</p>
              </div>
              {showGuests && (
                <div className="absolute left-1/2 -translate-x-1/2 mt-6 bg-white rounded-[16px] shadow-xl p-4 w-[300px] z-40 border border-gray-100">
                  <h3 className="text-lg font-bold mb-2">Guests & Rooms</h3>
                  <CounterRow
                    label="Rooms"
                    value={guests.rooms}
                    min={1}
                    onChange={(v) => setGuests({ ...guests, rooms: v })}
                  />
                  <CounterRow
                    label="Adults"
                    min={1}
                    value={guests.adults}
                    onChange={(v) => setGuests({ ...guests, adults: v })}
                  />
                  <CounterRow
                    label="Children"
                    min={0}
                    value={guests.children}
                    onChange={(v) => setGuests({ ...guests, children: v })}
                  />
                  <button
                    className="primary-btn w-full mt-3"
                    onClick={() => setShowGuests(false)}
                  >
                    Done
                  </button>
                </div>
              )}
            </div>
          </div>
          <div className="mt-8">
            <Button onClick={onRequestToBook} className="w-full">
              Request to Book
            </Button>
          </div>
        </div>
        <div className="flex justify-center mt-8">
          <button
            onClick={openFlagModal}
            className="flex items-center gap-1.5 text-[#D60012]"
          >
            <Icon src="/flag-red-icon.svg" w={18} h={19} />
            Report this listing
          </button>
        </div>
        <div ref={popoverContainerRef} />
        <Popover
          anchorRef={checkInRef}
          open={openCalendar === "checkin"}
          onClose={() => setOpenCalendar(null)}
          containerRef={popoverContainerRef}
          width={700}
          height={700}
        >
          <Calendar
            checkIn={demoDates.checkIn}
            checkOut={demoDates.checkOut}
            onDateSelect={(d) => handleDateSelect(d)}
          />
        </Popover>
        <Popover
          anchorRef={checkOutRef}
          open={openCalendar === "checkout"}
          onClose={() => setOpenCalendar(null)}
          containerRef={popoverContainerRef}
          width={700}
          height={700}
        >
          <Calendar
            checkIn={demoDates.checkIn}
            checkOut={demoDates.checkOut}
            onDateSelect={(d) => handleDateSelect(d)}
          />
        </Popover>
      </div>
    </div>
  );
};

/* -------------------- Main Component -------------------- */

const Details: React.FC<DetailsProps> = ({ hotelId, initialData }) => {
  const [activeSection, scrollToSection] = useActiveSection(
    SECTIONS as unknown as string[]
  );

  const [showWishlistModal, setShowWishlistModal] = useState(false);
  const [showFlagModal, setShowFlagModal] = useState(false);

  const property = initialData;
  const shortsData = useSelector((state: any) => state?.shorts?.list || []);

  // dates
  const today = useMemo(() => new Date(), []);
  const after3Days = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + 3);
    return d;
  }, []);

  const [demoDates, setDemoDates] = useState<DemoDates>({
    checkIn: today,
    checkOut: after3Days,
  });
  const [guests, setGuests] = useState<Guests>({
    rooms: 1,
    adults: 1,
    children: 0,
  });

  const handleDetailsDateSelect = useCallback(
    (date: Date) => {
      const { checkIn, checkOut } = demoDates;
      if (!checkIn || (checkIn && checkOut)) {
        setDemoDates({ checkIn: date, checkOut: null });
        return;
      }
      if (date < (checkIn as Date)) {
        setDemoDates({ checkIn: date, checkOut: null });
        return;
      }
      setDemoDates({ checkIn, checkOut: date });
    },
    [demoDates]
  );

  const handleRequestToBook = useCallback(() => {
    const payload = {
      checkIn: demoDates.checkIn ? demoDates.checkIn.toISOString() : null,
      checkOut: demoDates.checkOut ? demoDates.checkOut.toISOString() : null,
      rooms: guests.rooms,
      adults: guests.adults,
      children: guests.children,
    };
    console.log("Booking Payload:", payload, "Property ID:", property?._id);
  }, [demoDates, guests, property]);

  const scrollLeft = useCallback(() => {
    document
      .getElementById("similar-scroll")
      ?.scrollBy({ left: -350, behavior: "smooth" });
  }, []);
  const scrollRight = useCallback(() => {
    document
      .getElementById("similar-scroll")
      ?.scrollBy({ left: 350, behavior: "smooth" });
  }, []);

  const reviews = useMemo(
    () =>
      [...Array(4)].map((_, i) => ({
        name: ["William", "Olivia", "James", "Sophia"][i % 4],
        dateLabel: "5.0 • July 2025",
        text: "Nunc tempus vulputate fringilla. Aenean quis felis quis nulla aliquet dapibus iaculis nec lorem. Nullam vel est non purus aliquam pretium eget sit amet nulla.",
      })),
    []
  );

  // Map coordinates safely
  const mapUrl = useMemo(() => {
    if (property?.location?.coordinates) {
      // GeoJSON is [lng, lat], Google Maps Embed usually takes `q=lat,lng`
      const [lng, lat] = property.location.coordinates;
      return `https://maps.google.com/maps?q=${lat},${lng}&z=15&output=embed`;
    }
    // Fallback if missing
    return `https://maps.google.com/maps?q=${encodeURIComponent(
      property?.address?.city || "Lebanon"
    )}&z=12&output=embed`;
  }, [property]);

  console.log({ property });

  // Handle Missing Data Gracefully
  if (!property) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
        <div className="w-[120px] h-[120px] bg-gray-50 rounded-full flex items-center justify-center mb-6">
          <div className="opacity-20 grayscale">
            {/* Fallback icon if main one fails */}
            <Image
              src="/product.png"
              alt="Not found"
              width={60}
              height={60}
              className="object-contain"
            />
          </div>
        </div>
        <h2 className="text-[32px] font-bold text-[#073A56] mb-3">
          Property Not Found
        </h2>
        <p className="text-gray-500 max-w-[400px] leading-relaxed mb-8">
          We couldn't find the property details you're looking for. It may have
          been removed.
        </p>
        <Link
          href="/"
          className="h-[48px] px-8 flex items-center justify-center rounded-[8px] bg-[#073A56] text-white font-medium hover:bg-[#052c42] transition-colors"
        >
          Go Home
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="container mx-auto">
        <div className="flex justify-between gap-8 flex-col md:flex-row mt-10 mb-6">
          <div>
            <h2 className="text-[40px] lg:text-[50px] font-semibold leading-14 mb-1.5">
              {property.title || "Untitled Property"}
            </h2>
            <p className="text-[18px] capitalize">
              {property.placeType} in {property.address?.city} •{" "}
              {property.guestCapacity} guests • {property.bedrooms} bedrooms •{" "}
              {property.beds} beds • {property.bathrooms} baths
            </p>
          </div>

          <div className="flex gap-6 items-center">
            {property.rating ? (
              <button
                className="text-base underline flex items-center gap-1.5 hover:no-underline"
                aria-label="rating"
              >
                <Icon src="/rating-star.svg" w={20} h={20} />{" "}
                <span>
                  {property.rating} ({property.reviewCount || 0})
                </span>
              </button>
            ) : null}

            <button
              onClick={() => setShowWishlistModal(true)}
              className="text-base underline flex items-center gap-1.5 hover:no-underline"
              aria-label="save"
            >
              <Icon src="/heart-black-icon.svg" w={20} h={20} />{" "}
              <span>Save</span>
            </button>

            <button
              className="text-base underline flex items-center gap-1.5 hover:no-underline"
              aria-label="share"
            >
              <Icon src="/share-black-icon.svg" w={20} h={20} />{" "}
              <span>Share</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-x-6 gap-y-0 md:gap-8 xl:gap-12 border-b-1 border-color-2 pt-4 mb-5 sticky top-[80px] bg-white z-30">
          {SECTIONS.map((section) => (
            <button
              key={section}
              className={`text-base block pb-4 transition-colors capitalize ${
                activeSection === section
                  ? "text-[#073a56] font-semibold border-b-2 border-[#073a56]"
                  : "text-gray-500 hover:text-gray-800"
              }`}
              onClick={() => scrollToSection(section)}
            >
              {section}
            </button>
          ))}
        </div>

        <PhotoGrid photos={property.photos} />

        <div className="flex flex-col lg:flex-row gap-6 mt-6">
          <div className="my-6 flex-1">
            <div className="flex flex-col lg:flex-row justify-between gap-6">
              <HostRow />

              <div className="flex justify-between items-center flex-1">
                <Link
                  className="bg-[#BDBDBD] dark-text-color h-[56px] px-10 flex rounded-[9px] justify-center items-center transition-colors duration-300 ease-in-out hover:bg-gray-200"
                  href="#"
                >
                  Message Host
                </Link>
                <button aria-label="flag" className="ml-4">
                  <Image
                    src="/flag-black-icon.svg"
                    alt="flag"
                    width={18}
                    height={19}
                  />
                </button>
              </div>
            </div>

            <div className="border-t-1 border-color-2 mt-4 mb-7" />

            <section id="overview">
              <h6 className="text-[20px] font-bold mb-6">Description</h6>
              <p className="text-base leading-6">{property.description}</p>
              <div className="mt-4">
                <button className="text-base font-semibold underline flex gap-3 items-center hover:no-underline">
                  Read More{" "}
                  <Icon src="/arrow-down-black-icon.svg" w={12} h={9} />
                </button>
              </div>
            </section>

            <div className="border-t-1 border-color-2 mt-4 mb-7" />

            <AmenitiesBlock
              amenities={property.amenities}
              checkIn={property.checkInTime}
              checkOut={property.checkOutTime}
            />

            <div className="border-t-1 border-color-2 mt-4 mb-7" />

            <section id="calendar">
              <h6 className="text-[20px] font-bold mb-6">Calendar</h6>
              <div className="w-full">
                <Calendar
                  checkIn={demoDates.checkIn}
                  checkOut={demoDates.checkOut}
                  onDateSelect={handleDetailsDateSelect}
                />
              </div>
            </section>
          </div>

          <Sidebar
            demoDates={demoDates}
            guests={guests}
            setGuests={setGuests}
            onDateSelect={handleDetailsDateSelect}
            onRequestToBook={handleRequestToBook}
            openFlagModal={() => setShowFlagModal(true)}
            price={property.perNightPrice || property.basePrice || 0}
          />
        </div>

        <div className="border-t-1 border-color-2 mt-4 mb-7" />

        <section id="location">
          <h6 className="text-[20px] font-bold mb-6">Location</h6>
          <p className="mb-4 text-gray-600">
            {property.address?.city}, {property.address?.country}
          </p>
          <div className="rounded-[16px] overflow-hidden">
            <iframe
              className="border-0 w-full h-[420px]"
              src={mapUrl}
              width="100%"
              height="100%"
              title="Location Map"
              aria-hidden={false}
            />
          </div>
        </section>

        <div className="border-t-1 border-color-2 mt-4 mb-7" />

        <section id="reviews">
          <h6 className="flex text-[20px] font-bold mb-6 gap-3">
            Reviews -{" "}
            <span className="font-normal flex items-center gap-1.5">
              <Icon src="/rating-star.svg" w={24} h={23} />{" "}
              <span>
                {property.rating || "New"} ({property.reviewCount || 0})
              </span>
            </span>
          </h6>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {reviews.map((r, i) => (
              <ReviewCard
                key={i}
                name={r.name}
                dateLabel={r.dateLabel}
                text={r.text}
              />
            ))}
          </div>

          <div className="mt-8">
            <button className="text-base font-semibold underline flex gap-3 items-center hover:no-underline">
              Show All Reviews{" "}
              <Icon src="/arrow-down-black-icon.svg" w={12} h={9} />
            </button>
          </div>
        </section>

        <div className="border-t-1 border-color-2 mt-4 mb-7" />

        <section id="shorts">
          <h6 className="text-[20px] font-bold mb-6">
            Explore Shorts of Properties
          </h6>
          <div className="flex flex-col lg:flex-row gap-5">
            {shortsData?.length > 0 ? (
              shortsData.map((item: any, index: number) => {
                const userImage = item?.user?.image;
                const userName = item?.propertyId?.title;
                const initial = userName
                  ? userName.charAt(0).toUpperCase()
                  : null;

                return (
                  <Link
                    href={`/shorts?shortId=${item._id}`}
                    key={item._id || index}
                    className="relative overflow-hidden rounded-[16px] h-[300px] md:h-[300px] md:flex-1 block group"
                  >
                    {/* Background Image */}
                    <Image
                      src={item?.thumbnail || "/placeholder-shorts.jpg"}
                      alt={item?.propertyId?.title || "Property Short"}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      priority={index === 0}
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10">
                      <div className="flex items-center gap-2 absolute left-4 bottom-4 w-[90%]">
                        <div className="relative w-[40px] h-[40px] shrink-0">
                          {userImage ? (
                            <Image
                              src={userImage}
                              alt="Author"
                              fill
                              className="rounded-full object-cover border border-white/20"
                            />
                          ) : (
                            <div className="w-full h-full rounded-full bg-[#073A56] border border-white/20 flex items-center justify-center text-white">
                              {initial ? (
                                <span className="text-sm font-bold">
                                  {initial}
                                </span>
                              ) : (
                                <User size={20} />
                              )}
                            </div>
                          )}
                        </div>

                        <div className="min-w-0">
                          <h6 className="text-sm sm:text-base font-semibold text-white truncate">
                            {item?.propertyId?.title || "Untitled Property"}
                          </h6>
                          <p className="text-xs sm:text-sm text-white/90 flex items-center gap-1.5 mt-0.5">
                            <Image
                              src="/eye-icon.svg"
                              alt="views"
                              width={17}
                              height={14}
                              className="opacity-80"
                            />
                            {item.viewsCount || 0} views
                          </p>
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })
            ) : (
              <p className="text-gray-500">No shorts available.</p>
            )}
          </div>
        </section>

        <div className="border-t-1 border-color-2 mt-8 mb-10" />

        <div className="flex justify-between items-center mb-8">
          <h2 className="text-[40px] font-semibold">Similar listings</h2>
          <div className="sm:flex gap-2 hidden">
            <button
              onClick={scrollLeft}
              className="flex justify-center items-center w-[48px] h-[48px] bg-[#073A56] rounded-[9px] hover:bg-[#08548a]"
              aria-label="scroll left"
            >
              <Icon src="/arrow-snav-white-left.svg" w={16} h={13} />
            </button>
            <button
              onClick={scrollRight}
              className="flex justify-center items-center w-[48px] h-[48px] bg-[#073A56] rounded-[9px] hover:bg-[#08548a]"
              aria-label="scroll right"
            >
              <Icon src="/arrow-snav-white-right.svg" w={16} h={13} />
            </button>
          </div>
        </div>

        <div className="relative">
          <div
            id="similar-scroll"
            className="flex gap-5 overflow-x-auto scroll-smooth no-scrollbar pb-16"
          >
            {[...Array(8)].map((_, i) => (
              <SimilarCard key={i} />
            ))}
          </div>
        </div>
      </div>

      <CreateWishlistModal
        open={showWishlistModal}
        onClose={() => setShowWishlistModal(false)}
      />
      <FlagModal open={showFlagModal} onClose={() => setShowFlagModal(false)} />
    </div>
  );
};

export default Details;
