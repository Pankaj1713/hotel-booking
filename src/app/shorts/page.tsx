'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { useInView } from 'react-intersection-observer';
import { ChevronUp, ChevronDown, ThumbsUp, MessageCircle, Bookmark, Share2 } from 'lucide-react';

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
      id: '1',
      imageUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1080&h=1920&fit=crop',
      title: 'Seaside Serenity Villa',
      author: 'Luxury Homes',
      authorImage: 'https://i.pravatar.cc/150?img=1',
      likes: '10k',
      comments: '10k',
   },
   {
      id: '2',
      imageUrl: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1080&h=1920&fit=crop',
      title: 'Modern Downtown Apartment',
      author: 'Urban Living',
      authorImage: 'https://i.pravatar.cc/150?img=2',
      likes: '25k',
      comments: '5.2k',
   },
   {
      id: '3',
      imageUrl: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1080&h=1920&fit=crop',
      title: 'Cozy Mountain Retreat',
      author: 'Nature Escapes',
      authorImage: 'https://i.pravatar.cc/150?img=3',
      likes: '18k',
      comments: '3.8k',
   },
   {
      id: '4',
      imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1080&h=1920&fit=crop',
      title: 'Luxury Penthouse Suite',
      author: 'Elite Properties',
      authorImage: 'https://i.pravatar.cc/150?img=4',
      likes: '42k',
      comments: '8.1k',
   },
   {
      id: '5',
      imageUrl: 'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=1080&h=1920&fit=crop',
      title: 'Beachfront Paradise',
      author: 'Coastal Living',
      authorImage: 'https://i.pravatar.cc/150?img=5',
      likes: '35k',
      comments: '12k',
   },
   {
      id: '6',
      imageUrl: 'https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1080&h=1920&fit=crop',
      title: 'Minimalist Studio',
      author: '',
      authorImage: 'https://i.pravatar.cc/150?img=6',
      likes: '15k',
      comments: '2.5k',
   },
   {
      id: '7',
      imageUrl: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1080&h=1920&fit=crop',
      title: 'Garden Villa Estate',
      author: 'Green Living',
      authorImage: 'https://i.pravatar.cc/150?img=7',
      likes: '28k',
      comments: '6.7k',
   },
   {
      id: '8',
      imageUrl: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=1080&h=1920&fit=crop',
      title: 'Industrial Loft Space',
      author: 'Urban Design',
      authorImage: 'https://i.pravatar.cc/150?img=8',
      likes: '22k',
      comments: '4.3k',
   },
];

export default function ShortsFeed() {
   const [activeIndex, setActiveIndex] = useState(0);
   const containerRef = useRef<HTMLDivElement>(null);
   const shortRefs = useRef<(HTMLDivElement | null)[]>([]);

   // Navigation functions
   const scrollToShort = (index: number) => {
      if (shortRefs.current[index]) {
         shortRefs.current[index]?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
         });
      }
   };

   const handlePrevious = () => {
      if (activeIndex > 0) {
         scrollToShort(activeIndex - 1);
      }
   };

   const handleNext = () => {
      if (activeIndex < shorts.length - 1) {
         scrollToShort(activeIndex + 1);
      }
   };

   // Individual Short Item Component
   const ShortItem = ({ short, index }: { short: Short; index: number }) => {
      const { ref, inView } = useInView({
         threshold: 0.7,
      });

      useEffect(() => {
         if (inView) {
            setActiveIndex(index);
         }
      }, [inView, index]);

      return (
         <div
            ref={(el) => {
               shortRefs.current[index] = el;
               ref(el);
            }}
            className="snap-start snap-always flex-shrink-0 w-full h-screen relative flex items-center justify-center"
         >
            {/* Image Container */}
            <div className="relative w-full max-w-[522px] h-[calc(100vh-110px)] sm:h-[calc(100vh-150px)] mt-[-210px] sm:mt-[80px]">
               
               
               <Image
                  src={short.imageUrl}
                  alt={short.title}
                  fill
                  className="object-cover rounded-[24px]"
                  priority={index < 3}
                  sizes="(max-width: 768px) 100vw, 420px"
               />
   
               {/* Gradient Overlay */}
               <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/70 rounded-[24px]"   />

               {/* Bottom Info */}
               <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
                  <div className="flex items-center gap-3">
                     <div className="w-[53px] h-[53px] rounded-full overflow-hidden bg-gray-200">
                        <Image
                           src={short.authorImage}
                           alt={short.author}
                           width={53}
                           height={53}
                           className="object-cover"
                        />
                     </div>
                     <span className="text-white font-semibold text-xl">{short.author}</span>
                  </div>
                  {/* <h3 className="text-white font-semibold text-base mb-1">{short.title}</h3> */}
               </div>

               {/* Right Side Action Buttons */}
               <div className="absolute right-3 lg:right-[-60px] bottom-24 z-10 flex flex-col gap-5">
                  {/* Like */}
                  <button className="flex flex-col items-center gap-1 hover:scale-110 transition-transform">
                     <div className="w-[40px] h-[40px] rounded-full bg-[#E7E7E7] backdrop-blur-sm flex items-center justify-center">
                        <Image
                           src="/thumb-black-icon.svg"
                           alt="Icon"
                           width={18}
                           height={17}
                        />
                     </div>
                     <span className="text-sm text-white sm:text-[#353535]  font-medium">{short.likes}</span>
                  </button>

                  {/* Comment */}
                  <button className="flex flex-col items-center gap-1 hover:scale-110 transition-transform">
                     <div className="w-[40px] h-[40px] rounded-full bg-[#E7E7E7] backdrop-blur-sm flex items-center justify-center">
                         <Image
                           src="/view-black-icon.svg"
                           alt="Icon"
                           width={18}
                           height={15}
                        />
                     </div>
                     <span className="text-sm text-white sm:text-[#353535]  font-medium">{short.comments}</span>
                  </button>

                  {/* Save */}
                  <button className="flex flex-col items-center gap-1 hover:scale-110 transition-transform">
                     <div className="w-[40px] h-[40px] rounded-full bg-[#E7E7E7] backdrop-blur-sm flex items-center justify-center">
                         <Image
                           src="/bookmark-black-icon.svg"
                           alt="Icon"
                           width={14}
                           height={19}
                        />
                     </div>
                     <span className="text-sm text-white sm:text-[#353535]  font-medium">Save</span>
                  </button>

                  {/* Share */}
                  <button className="flex flex-col items-center gap-1 hover:scale-110 transition-transform">
                     <div className="w-[40px] h-[40px] rounded-full bg-[#E7E7E7] backdrop-blur-sm flex items-center justify-center">
                       <Image
                           src="/share-black-icon2.svg"
                           alt="Icon"
                           width={20}
                           height={18}
                        />
                     </div>
                     <span className="text-sm text-white sm:text-[#353535]  font-medium">Share</span>
                  </button>
               </div>
            </div>
         </div>
      );
   };

   return (
      <div className="relative w-full h-screen">
         {/* Scrollable Container */}
         <div
            ref={containerRef}
            className="w-full h-screen overflow-y-scroll snap-y snap-mandatory scrollbar-hide"
            style={{ scrollSnapType: 'y mandatory' }}
         >
            {shorts.map((short, index) => (
               <ShortItem key={short.id} short={short} index={index} />
            ))}
         </div>

         {/* Navigation Arrows - Desktop Only */}
         <div className="hidden md:flex absolute right-6 top-1/2 -translate-y-1/2 z-20 flex-col gap-4">
            {/* Up Arrow */}
            <button
               onClick={handlePrevious}
               disabled={activeIndex === 0}
               className={`w-[52px] h-[52px] rounded-full bg-[#353535]  flex items-center justify-center hover:bg-[#073A56] transition-all ${activeIndex === 0 ? 'opacity-30 cursor-not-allowed' : 'opacity-100'
                  }`}
               aria-label="Previous short"
            >
               <ChevronUp className="w-6 h-6 text-white" />
            </button>

            {/* Down Arrow */}
            <button
               onClick={handleNext}
               disabled={activeIndex === shorts.length - 1}
               className={`w-[52px] h-[52px] rounded-full bg-[#353535]  flex items-center justify-center hover:bg-[#073A56] transition-all ${activeIndex === shorts.length - 1 ? 'opacity-30 cursor-not-allowed' : 'opacity-100'
                  }`}
               aria-label="Next short"
            >
               <ChevronDown className="w-6 h-6 text-white" />
            </button>
         </div>

         {/* Current Position Indicator - Optional */}
         <div className="hidden md:block absolute top-6 left-1/2 -translate-x-1/2 z-20">
            {/* <div className="bg-black/50 backdrop-blur-sm px-3 py-1.5 rounded-full">
          <span className="text-white text-xs font-medium">
            {activeIndex + 1} / {shorts.length}
          </span>
        </div> */}
         </div>
      </div>
   );
}
