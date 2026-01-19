"use client";

import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import CreateWishlistModal from "@/components/modal/createWishlist";
import FlagModal from "@/components/modal/flag";
import Calendar from "@/components/ui/Calendar";
import CounterRow from "@/components/ui/CounterRow";
import Button from "@/components/ui/Button";
import { pluralize } from "@/utils/utils";
import Link from "next/link";
import { Popover } from "@/components/ui/Popover";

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

/* -------------------- Hooks -------------------- */

function useActiveSection(
  sectionIds: readonly string[],
  offset = 120
): [string, (id: string) => void] {
  const [active, setActive] = useState<string>(sectionIds[0] || "");
  const lastScrollY = useRef<number>(0);
  const rafId = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => {
      if (rafId.current != null) return;

      rafId.current = window.requestAnimationFrame(() => {
        rafId.current = null;
        if (window.scrollY === lastScrollY.current) return;
        lastScrollY.current = window.scrollY;

        let current = "";
        for (const section of sectionIds) {
          const el = document.getElementById(section);
          if (!el) continue;
          const top = el.getBoundingClientRect().top;
          if (top <= offset) current = section;
        }
        if (current && current !== active) setActive(current);
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId.current != null) window.cancelAnimationFrame(rafId.current);
    };
  }, [active, sectionIds, offset]);

  const scrollToSection = useCallback((id: string) => {
    const element = document.getElementById(id);
    if (!element) return;
    const offsetPx = -100;
    const y = element.getBoundingClientRect().top + window.scrollY + offsetPx;
    window.scrollTo({ top: y, behavior: "smooth" });
  }, []);

  return [active, scrollToSection];
}

function useOutsideClick(
  refs: React.RefObject<HTMLElement | null>[],
  handler: (e: MouseEvent) => void,
  deps: React.DependencyList = []
) {
  useEffect(() => {
    const onMouseDown = (e: MouseEvent) => {
      const target = e.target as Node;
      const inside = refs.some((r) => r.current && r.current.contains(target));
      if (!inside) handler(e);
    };
    document.addEventListener("mousedown", onMouseDown);
    return () => document.removeEventListener("mousedown", onMouseDown);
  }, deps);
}

const Icon: React.FC<{
  src: string;
  alt?: string;
  w?: number;
  h?: number;
  className?: string;
}> = ({ src, alt = "", w = 20, h = 20, className }) => (
  <Image src={src} alt={alt} width={w} height={h} className={className} />
);

const PhotoGrid: React.FC = React.memo(() => {
  return (
    <section id="photos" className="photos">
      <div className="flex gap-1 sm:gap-4">
        <div className="flex-1">
          <div className="card">
            <Image
              className="rounded-tl-[16px] rounded-bl-[16px] w-full h-[200px] sm:h-[542px] object-cover object-center"
              src="/product.png"
              alt="Main photo"
              width={631}
              height={513}
            />
          </div>
        </div>
        <div className="flex-1">
          <div className="grid grid-cols-2 gap-1 sm:gap-4">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="card">
                <Image
                  className={[
                    "w-full h-[98px] sm:h-[263px] object-cover object-center",
                    i === 1 && "rounded-tr-[16px]",
                    i === 3 && "rounded-br-[16px]",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  src="/product.png"
                  alt={`Photo ${i + 1}`}
                  width={304}
                  height={228}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
});

const HostRow: React.FC = React.memo(() => (
  <div className="flex flex-1 gap-2">
    <div>
      <Image
        className="rounded-full"
        src="/profile.png"
        alt="Host avatar"
        width={70}
        height={70}
      />
    </div>
    <div>
      <p className="text-base light-text-color">Hosted by</p>
      <h6 className="text-lg font-semibold">Selena Doberm</h6>
      <p className="text-sm font-semibold light-text-color">5 years hosting</p>
    </div>
  </div>
));

const AmenitiesBlock: React.FC = React.memo(() => (
  <section id="amenities">
    <h6 className="text-[20px] font-bold mb-6">Amenities</h6>
    <div className="grid grid-cols-2 grid-rows-3 gap-9 pl-4">
      <div className="flex items-center gap-3">
        <Icon src="/kitchen-black-icon.svg" w={17} h={17} />
        <p>Kitchen</p>
      </div>
      <div className="flex items-center gap-3">
        <Icon src="/wifi-black-icon.svg" w={20} h={14} />
        <p>Free Wireless Internet</p>
      </div>
      <div className="flex items-center gap-3">
        <Icon src="/machine-black-icon.svg" w={20} h={22} />
        <p>Washing Machine</p>
      </div>
      <div className="flex items-center gap-3">
        <Icon src="/pool-black-icon.svg" w={20} h={18} />
        <p>Pool</p>
      </div>
      <div className="flex items-center gap-3">
        <Icon src="/tv-black-icon.svg" w={20} h={19} />
        <p>Television</p>
      </div>
      <div className="flex items-center gap-3">
        <Icon src="/bbq-black-icon.svg" w={17} h={24} />
        <p>Barbecue</p>
      </div>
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
          <p className="text-sm light-text-color mt-1.5">From 15:00 to 18:00</p>
          <p className="text-sm light-text-color">
            You’ll need to let the property know in advance what time you’ll
            arrive.
          </p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <Icon src="/checkout-black-icon.svg" w={21} h={20} />
        <div>
          <p className="font-bold">Check-out</p>
          <p className="text-sm light-text-color mt-1.5">From 8:00 to 11:00</p>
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

      <div className="flex items-center gap-4">
        <Icon src="/smoke-black-icon.svg" w={22} h={21} />
        <div>
          <p className="font-bold">Smoking</p>
          <p className="text-sm light-text-color mt-1.5">Smoking not allowed</p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <Icon src="/foot-black-icon.svg" w={22} h={21} />
        <div>
          <p className="font-bold">Pets</p>
          <p className="text-sm light-text-color mt-1.5">
            Pets are not allowed
          </p>
        </div>
      </div>
    </div>
  </section>
));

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

const ShortCard: React.FC = React.memo(() => (
  <div className="card relative overflow-hidden flex-1">
    <Image
      className="w-full h-[520px] object-cover object-center rounded-[16px]"
      src="/product.png"
      alt="short"
      width={305}
      height={520}
    />
    <div className="bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0.4)_100%)] absolute top-0 left-0 right-0 bottom-0 z-10">
      <div className="flex items-center gap-2 absolute left-4 bottom-4">
        <Image
          className="w-[40px] h-[40px] object-cover object-center rounded-full"
          src="/product.png"
          alt="author"
          width={40}
          height={40}
        />
        <div>
          <h6 className="text-base font-semibold text-white">
            Seaside Serenity Villa
          </h6>
          <p className="text-sm text-white gap-0.5 flex items-center">
            <Icon src="/eye-icon.svg" w={17} h={14} /> <span>600 views</span>
          </p>
        </div>
      </div>
    </div>
  </div>
));

const SimilarCard: React.FC = React.memo(() => (
  <div className="min-w-[300px] md:min-w-[350px] xl:min-w-[320px] card rounded-[16px] border border-color transition-shadow hover:shadow-[0_12px_24px_0_#0000001F] overflow-hidden">
    <div className="relative">
      <button
        aria-label="save"
        className="w-[32px] h-[32px] rounded-full bg-white absolute top-5 right-5 bg-[url('/heart-icon.svg')] bg-center bg-no-repeat bg-size-[19px]"
      />
      <Image
        src="/product.png"
        alt="similar"
        width={305}
        height={220}
        className="w-full h-[220px]"
      />
    </div>

    <div className="p-4">
      <div className="space-y-2">
        <h4 className="text-base font-semibold cursor-pointer hover:underline">
          Seaside Serenity Villa
        </h4>
        <p className="flex items-center gap-1.5">
          <Icon src="/star-icon.svg" w={16} h={16} />{" "}
          <span className="text-sm">4.5 (150)</span>
        </p>
        <p className="flex items-center gap-1.5">
          <Icon src="/location2-icon.svg" w={12} h={15} />{" "}
          <span>Beirut, Lebanon, Middle East</span>
        </p>
      </div>

      <div className="flex justify-between mt-6">
        <p className="primary-text-color">
          <strong>$100</strong>/night
        </p>
        <button className="flex gap-1.5 items-center underline">
          <span>View Details</span>
          <Icon src="/arrow-right-icon.svg" w={16} h={13} />
        </button>
      </div>
    </div>
  </div>
));

/* -------------------- Sidebar (with portal calendar popover) -------------------- */

const Sidebar: React.FC<{
  demoDates: DemoDates;
  guests: Guests;
  setGuests: (g: Guests) => void;
  onDateSelect: (date: Date) => void;
  onRequestToBook: () => void;
  openFlagModal: () => void;
}> = ({
  demoDates,
  guests,
  setGuests,
  onDateSelect,
  onRequestToBook,
  openFlagModal,
}) => {
  const checkInRef = useRef<HTMLDivElement | null>(null);
  const checkOutRef = useRef<HTMLDivElement | null>(null);
  const guestsRef = useRef<HTMLDivElement | null>(null);
  const popoverContainerRef = useRef<HTMLDivElement | null>(null);

  // which popup is open: null | 'checkin' | 'checkout'
  const [openCalendar, setOpenCalendar] = useState<
    "checkin" | "checkout" | null
  >(null);
  const [showGuests, setShowGuests] = useState(false);

  // close calendar/guests when clicking outside (popover is in portal, so provide its ref too)
  useOutsideClick(
    [checkInRef, checkOutRef, guestsRef, popoverContainerRef],
    () => {
      setShowGuests(false);
      setOpenCalendar(null);
    },
    [openCalendar, showGuests]
  );

  // auto close calendar when both dates selected (Airbnb-like)
  useEffect(() => {
    if (demoDates.checkIn && demoDates.checkOut) {
      setOpenCalendar(null);
    }
  }, [demoDates.checkIn, demoDates.checkOut]);

  return (
    <div className="w-full lg:w-[413px]">
      <div className="sticky top-50">
        <div className="w-full xl:w-[413px] p-[32px] shadow-[0px_2px_20px_0px_#0000001F] rounded-[24px]">
          <p className="text-lg mb-4">
            <strong className="text-[24px] font-semibold text-[#073A56]">
              $3,333
            </strong>{" "}
            for 2 nights
          </p>

          <div className="rounded-[12px] border border-color-2 p-6">
            <div className="flex justify-between border-b-1 border-color-2 pb-4 mb-4">
              <div
                ref={checkInRef}
                className="relative"
                onClick={() => {
                  setShowGuests(false);
                  setOpenCalendar((s) => (s === "checkin" ? null : "checkin"));
                }}
              >
                <div className="cursor-pointer select-none">
                  <p className="flex gap-4 text-base">
                    Check-in <Icon src="/calender-black-icon-2.svg" />
                  </p>
                  <p className="text-base mt-2.5">
                    {demoDates.checkIn
                      ? demoDates.checkIn.toLocaleDateString("en-GB")
                      : "--/--/----"}
                  </p>
                </div>
              </div>

              <div
                ref={checkOutRef}
                className="relative"
                onClick={() => {
                  setShowGuests(false);
                  setOpenCalendar((s) =>
                    s === "checkout" ? null : "checkout"
                  );
                }}
              >
                <div className="cursor-pointer select-none">
                  <p className="flex gap-4 text-base">
                    Check-out <Icon src="/calender-black-icon-2.svg" />
                  </p>
                  <p className="text-base mt-2.5">
                    {demoDates.checkOut
                      ? demoDates.checkOut.toLocaleDateString("en-GB")
                      : "--/--/----"}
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
                <p className="text-lg">Guests</p>
                <p className="text-base mt-2">
                  {`${pluralize(guests.rooms, "Room")}, ${pluralize(
                    guests.adults,
                    "Adult"
                  )}, ${pluralize(guests.children, "Child")}`}
                </p>
              </div>

              {showGuests && (
                <div className="absolute left-1/2 -translate-x-1/2 mt-6 bg-white rounded-[16px] shadow-xl p-4 w-[300px] z-40">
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

        {/* Calendar popovers rendered into body via Popover */}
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
            onDateSelect={(d) => {
              onDateSelect(d);
              // keep open to allow selecting checkout, auto-close handled by effect
            }}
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
            onDateSelect={(d) => {
              onDateSelect(d);
            }}
          />
        </Popover>
      </div>
    </div>
  );
};

/* -------------------- Main Component -------------------- */

const Details: React.FC<{ hotelId: string }> = ({ hotelId }) => {
  const [activeSection, scrollToSection] = useActiveSection(
    SECTIONS as unknown as string[]
  );

  const [showWishlistModal, setShowWishlistModal] = useState(false);
  const [showFlagModal, setShowFlagModal] = useState(false);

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
    console.log("Request to book payload:", payload);
  }, [demoDates, guests]);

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

  return (
    <div>
      <div className="container mx-auto">
        <div className="flex justify-between gap-8 flex-col md:flex-row mt-10 mb-6">
          <div>
            <h2 className="text-[40px] lg:text-[50px] font-semibold leading-14 mb-1.5">
              Private Room in Beirut
            </h2>
            <p className="text-[18px]">
              Entire Unit in Beirut• 3 guests • 1 bedroom • 2 beds • 1 bathroom
            </p>
          </div>

          <div className="flex gap-6 items-center">
            <button
              className="text-base underline flex items-center gap-1.5 hover:no-underline"
              aria-label="rating"
            >
              <Icon src="/rating-star.svg" w={20} h={20} />{" "}
              <span>4.5 (150)</span>
            </button>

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

        {/* <div className="flex flex-wrap gap-x-6 gap-y-0 md:gap-8 xl:gap-12 border-b-1 border-color-2 pt-4 mb-5 sticky top-22 bg-white z-100"> */}
        <div className="flex flex-wrap gap-x-6 gap-y-0 md:gap-8 xl:gap-12 border-b-1 border-color-2 pt-4 mb-5 sticky top-22 bg-white z-30">
          {SECTIONS.map((section) => (
            <button
              key={section}
              className={`text-base block pb-4 ${
                activeSection === section
                  ? "text-[#073a56] font-semibold border-b-0 sm:border-b-2"
                  : "light-text-color"
              }`}
              onClick={() => scrollToSection(section)}
            >
              {section.charAt(0).toUpperCase() + section.slice(1)}
            </button>
          ))}
        </div>

        <PhotoGrid />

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
              <p className="text-base leading-6">
                Donec posuere elementum leo, id sollicitudin felis scelerisque
                vel. Duis sollicitudin ornare arcu vestibulum pretium. Sed ac
                velit eu dolor accumsan porttitor. Quisque eget bibendum ex.
                Nullam lobortis a quam in sagittis. Phasellus dui turpis,
                consequat non accumsan et, ultrices ut nulla. Phasellus
                consectetur mi nisi, ut pharetra odio tristique in. Etiam eget
                eros ac odio scelerisque mollis at et erat. Nunc id sapien sit
                amet ex interdum elementum ac sed libero.
              </p>
              <div className="mt-4">
                <button className="text-base font-semibold underline flex gap-3 items-center hover:no-underline">
                  Read More{" "}
                  <Icon src="/arrow-down-black-icon.svg" w={12} h={9} />
                </button>
              </div>
            </section>

            <div className="border-t-1 border-color-2 mt-4 mb-7" />

            <AmenitiesBlock />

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
          />
        </div>

        <div className="border-t-1 border-color-2 mt-4 mb-7" />

        <section id="location">
          <h6 className="text-[20px] font-bold mb-6">Location</h6>
          <div className="rounded-[16px] overflow-hidden">
            <iframe
              className="border-0 w-full h-[420px]"
              src="https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d2965.0824050173574!2d-93.63905729999999!3d41.998507000000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1sWebFilings%2C+University+Boulevard%2C+Ames%2C+IA!5e0!3m2!1sen!2sus!4v1390839289319"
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
              <span>4.5 (150)</span>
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
            {[...Array(4)].map((_, i) => (
              <ShortCard key={i} />
            ))}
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
