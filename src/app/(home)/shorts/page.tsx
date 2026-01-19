"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { useInView } from "react-intersection-observer";
import { ChevronUp, ChevronDown } from "lucide-react";

interface Short {
  id: string;
  imageUrl: string;
  title: string;
  author: string;
  authorImage: string;
  likes: string;
  comments: string;
}

const shorts: Short[] = [
  {
    id: "1",
    imageUrl:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1080&h=1920&fit=crop",
    title: "Seaside Serenity Villa",
    author: "Luxury Homes",
    authorImage: "https://i.pravatar.cc/150?img=1",
    likes: "10k",
    comments: "10k",
  },
  {
    id: "2",
    imageUrl:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1080&h=1920&fit=crop",
    title: "Modern Downtown Apartment",
    author: "Urban Living",
    authorImage: "https://i.pravatar.cc/150?img=2",
    likes: "25k",
    comments: "5.2k",
  },
  {
    id: "3",
    imageUrl:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1080&h=1920&fit=crop",
    title: "Cozy Mountain Retreat",
    author: "Nature Escapes",
    authorImage: "https://i.pravatar.cc/150?img=3",
    likes: "18k",
    comments: "3.8k",
  },
  {
    id: "4",
    imageUrl:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1080&h=1920&fit=crop",
    title: "Luxury Penthouse Suite",
    author: "Elite Properties",
    authorImage: "https://i.pravatar.cc/150?img=4",
    likes: "42k",
    comments: "8.1k",
  },
  {
    id: "5",
    imageUrl:
      "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=1080&h=1920&fit=crop",
    title: "Beachfront Paradise",
    author: "Coastal Living",
    authorImage: "https://i.pravatar.cc/150?img=5",
    likes: "35k",
    comments: "12k",
  },
  {
    id: "6",
    imageUrl:
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1080&h=1920&fit=crop",
    title: "Minimalist Studio",
    author: "",
    authorImage: "https://i.pravatar.cc/150?img=6",
    likes: "15k",
    comments: "2.5k",
  },
  {
    id: "7",
    imageUrl:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1080&h=1920&fit=crop",
    title: "Garden Villa Estate",
    author: "Green Living",
    authorImage: "https://i.pravatar.cc/150?img=7",
    likes: "28k",
    comments: "6.7k",
  },
  {
    id: "8",
    imageUrl:
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=1080&h=1920&fit=crop",
    title: "Industrial Loft Space",
    author: "Urban Design",
    authorImage: "https://i.pravatar.cc/150?img=8",
    likes: "22k",
    comments: "4.3k",
  },
];

export default function ShortsFeed() {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const shortRefs = useRef<(HTMLDivElement | null)[]>([]);

  const scrollToShort = (index: number) => {
    if (shortRefs.current[index]) {
      shortRefs.current[index]?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  const handlePrevious = () =>
    activeIndex > 0 && scrollToShort(activeIndex - 1);
  const handleNext = () =>
    activeIndex < shorts.length - 1 && scrollToShort(activeIndex + 1);

  const ShortItem = ({ short, index }: { short: Short; index: number }) => {
    const { ref, inView } = useInView({ threshold: 0.6 });

    useEffect(() => {
      if (inView) setActiveIndex(index);
    }, [inView, index]);

    return (
      <div
        ref={(el) => {
          shortRefs.current[index] = el;
          ref(el);
        }}
        /* REMOVED bg-black here to allow parent background to show through if needed, 
           or kept if you want the 'theater' look */
        className="snap-start snap-always flex-shrink-0 w-full h-[100dvh] relative flex items-center justify-center overflow-hidden "
      >
        {/* Media Container - Removed LG height restriction to ensure it fills the DVH */}
        <div className="relative w-full lg:max-w-[450px] h-full transition-all duration-500 shadow-2xl">
          <Image
            src={short.imageUrl}
            alt={short.title}
            fill
            className="object-cover sm:rounded-[24px]"
            priority={index < 2}
            sizes="(max-width: 768px) 100vw, 450px"
          />

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/90 sm:rounded-[24px]" />

          {/* Bottom Info Overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-6 pb-12 z-10 pointer-events-none">
            <div className="flex items-center gap-3">
              <div className="w-[50px] h-[50px] rounded-full overflow-hidden border-2 border-white/50">
                <Image
                  src={short.authorImage}
                  alt={short.author}
                  width={50}
                  height={50}
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-white font-bold text-lg drop-shadow-md">
                  {short.author}
                </span>
                <span className="text-white/80 text-sm drop-shadow-sm">
                  {short.title}
                </span>
              </div>
            </div>
          </div>

          {/* Right Side Sidebar Actions */}
          <div className="absolute right-4 bottom-28 z-20 flex flex-col gap-6">
            <ActionButton src="/thumb-black-icon.svg" label={short.likes} />
            <ActionButton src="/view-black-icon.svg" label={short.comments} />
            <ActionButton src="/bookmark-black-icon.svg" label="Save" />
            <ActionButton src="/share-black-icon2.svg" label="Share" />
          </div>
        </div>
      </div>
    );
  };

  return (
    /* CHANGE: Changed bg-[#121212] to bg-white or transparent if you don't want black bars on desktop */
    <div className="fixed inset-0 w-full h-[100dvh] bg-white overflow-hidden overscroll-none">
      <div
        ref={containerRef}
        className="w-full h-full overflow-y-scroll snap-y snap-mandatory scrollbar-hide"
        style={{
          scrollSnapType: "y mandatory",
          touchAction: "pan-y",
        }}
      >
        {shorts.map((short, index) => (
          <ShortItem key={short.id} short={short} index={index} />
        ))}
      </div>

      {/* Navigation Arrows */}
      <div className="hidden lg:flex absolute right-10 top-1/2 -translate-y-1/2 z-30 flex-col gap-4">
        <NavButton
          onClick={handlePrevious}
          disabled={activeIndex === 0}
          icon={<ChevronUp size={28} />}
        />
        <NavButton
          onClick={handleNext}
          disabled={activeIndex === shorts.length - 1}
          icon={<ChevronDown size={28} />}
        />
      </div>
    </div>
  );
}

const ActionButton = ({ src, label }: { src: string; label: string }) => (
  <button className="flex flex-col items-center gap-1.5 group cursor-pointer active:scale-90 transition-transform">
    <div className="w-[48px] h-[48px] rounded-full bg-black/20 backdrop-blur-md flex items-center justify-center border border-white/20 group-hover:bg-black/40 transition-all shadow-lg">
      <Image
        src={src}
        alt="Icon"
        width={22}
        height={22}
        className="brightness-0 invert"
      />
    </div>
    <span className="text-[11px] text-white font-semibold drop-shadow-lg uppercase tracking-wider">
      {label}
    </span>
  </button>
);

const NavButton = ({ onClick, disabled, icon }: any) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className={`w-[56px] h-[56px] rounded-full bg-gray-100 text-gray-800 flex items-center justify-center hover:bg-[#073A56] hover:text-white transition-all shadow-md border border-gray-200 ${
      disabled ? "opacity-20 cursor-not-allowed" : "opacity-100 hover:scale-110"
    }`}
  >
    {icon}
  </button>
);
