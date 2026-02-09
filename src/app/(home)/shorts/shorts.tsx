"use client";

import { useState, useRef, useEffect, useMemo, useCallback } from "react";
import Image from "next/image";
import { useInView } from "react-intersection-observer";
import {
  ChevronUp,
  ChevronDown,
  Play,
  Bookmark,
  Share2,
  ThumbsUp,
  Eye,
  User, // Import User icon for fallback
} from "lucide-react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { putAPI } from "@/api/services";
import { APIS } from "@/api/endPoints";
import { useSelector } from "react-redux";

// --- Types ---
interface ShortUser {
  _id: string;
  name: string;
  image?: string; // Optional because it might be null/undefined
  email?: string;
}

interface ShortProperty {
  title: string;
  address?: {
    city: string;
  };
}

interface Short {
  id: string;
  imageUrl: string;
  videoUrl: string;
  title: string;
  location: string;
  authorImage?: string;
  likes: number | string;
  viewsCount: number | string;
  isLiked?: boolean;
  isSaved?: boolean;
  user?: ShortUser;
  propertyId?: ShortProperty;
}

const HEADER_HEIGHT = "80px";

export default function ShortsFeed({ data }: { data: any[] }) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const shortRefs = useRef<(HTMLDivElement | null)[]>([]);
  const initialLoadDone = useRef(false);

  // 1. Map Data to Interface
  const shorts: Short[] = useMemo(() => {
    if (!data) return [];
    return data.map((item) => ({
      id: item._id,
      videoUrl: item.link,
      imageUrl: item.thumbnail || "/placeholder-shorts.jpg",
      title: item.propertyId?.title || "Untitled Property",
      location: item.propertyId?.address?.city || "Unknown Location",
      authorImage: item?.user?.image,
      likes: item.likeCount || 0,
      viewsCount: item.viewsCount || 0,
      isLiked: item.isLike || false,
      isSaved: item.isSave || false,
      user: item?.user,
      propertyId: item?.propertyId,
    }));
  }, [data]);

  // 2. Determine Initial Index
  const initialIndex = useMemo(() => {
    const paramId = searchParams.get("shortId");
    if (!paramId || shorts.length === 0) return 0;
    const idx = shorts.findIndex((s) => s.id === paramId);
    return idx !== -1 ? idx : 0;
  }, [shorts, searchParams]);

  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const [isReady, setIsReady] = useState(initialIndex === 0);

  const scrollToShort = (index: number) => {
    if (index >= 0 && index < shorts.length) {
      shortRefs.current[index]?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  useEffect(() => {
    if (shorts.length === 0 || initialLoadDone.current) return;

    if (initialIndex > 0) {
      shortRefs.current[initialIndex]?.scrollIntoView({ block: "start" });
      setTimeout(() => {
        setIsReady(true);
      }, 300);
    } else {
      setIsReady(true);
    }
    initialLoadDone.current = true;
  }, [shorts, initialIndex]);

  const updateUrl = useCallback(
    (index: number) => {
      const currentShort = shorts[index];
      if (!currentShort) return;

      const currentParams = new URLSearchParams(searchParams.toString());
      if (currentParams.get("shortId") !== currentShort.id) {
        currentParams.set("shortId", currentShort.id);
        router.replace(`${pathname}?${currentParams.toString()}`, {
          scroll: false,
        });
      }
    },
    [shorts, pathname, router, searchParams]
  );

  useEffect(() => {
    if (shorts.length > 0 && isReady) {
      updateUrl(activeIndex);
    }
  }, [activeIndex, shorts.length, updateUrl, isReady]);

  if (shorts.length === 0) {
    return (
      <div className="flex items-center justify-center h-screen text-white bg-black">
        No shorts available.
      </div>
    );
  }

  return (
    <div
      className="fixed w-full bg-white overflow-hidden"
      style={{
        height: `calc(100dvh - ${HEADER_HEIGHT})`,
        top: HEADER_HEIGHT,
        left: 0,
      }}
    >
      <div className="h-full overflow-y-scroll snap-y snap-mandatory scrollbar-hide">
        {shorts.map((short, index) => (
          <ShortItem
            key={short.id}
            short={short}
            index={index}
            setActiveIndex={setActiveIndex}
            shortRefs={shortRefs}
            headerHeight={HEADER_HEIGHT}
            isReady={isReady}
          />
        ))}
      </div>

      <div className="hidden lg:flex absolute right-8 top-1/2 -translate-y-1/2 z-30 flex-col gap-4">
        <NavButton
          icon={<ChevronUp size={24} />}
          disabled={activeIndex === 0}
          onClick={() => scrollToShort(activeIndex - 1)}
        />
        <NavButton
          icon={<ChevronDown size={24} />}
          disabled={activeIndex === shorts.length - 1}
          onClick={() => scrollToShort(activeIndex + 1)}
        />
      </div>
    </div>
  );
}

// --- Short Item Props Interface ---
interface ShortItemProps {
  short: Short;
  index: number;
  setActiveIndex: (index: number) => void;
  shortRefs: React.MutableRefObject<(HTMLDivElement | null)[]>;
  headerHeight: string;
  isReady: boolean;
}

function ShortItem({
  short,
  index,
  setActiveIndex,
  shortRefs,
  headerHeight,
  isReady,
}: ShortItemProps) {
  const { ref, inView } = useInView({ threshold: 0.5 });
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const [isLiked, setIsLiked] = useState(!!short.isLiked);
  const [likeCount, setLikeCount] = useState(Number(short.likes) || 0);
  const [isSaved, setIsSaved] = useState(!!short.isSaved);

  const token = useSelector((state: any) => state.auth?.token);

  // --- Avatar Logic ---
  const userImage = short.authorImage || short.user?.image;
  // Fallback: Use User Name or Property Title for the initial
  const userNameForInitial = short.user?.name || short.propertyId?.title;
  const initial = userNameForInitial
    ? userNameForInitial.charAt(0).toUpperCase()
    : null;

  const handleLike = async () => {
    const previousLikedState = isLiked;
    setIsLiked(!previousLikedState);
    setLikeCount((prev) => (previousLikedState ? prev - 1 : prev + 1));
    try {
      const apiEndpoint = previousLikedState
        ? APIS.UNLIKE_SHORT
        : APIS.LIKE_SHORT;
      await putAPI(apiEndpoint, { id: short.id });
    } catch (error) {
      console.error("Like error:", error);
      setIsLiked(previousLikedState);
      setLikeCount((prev) => (previousLikedState ? prev + 1 : prev - 1));
    }
  };

  const handleSave = async () => {
    const previousSavedState = isSaved;
    setIsSaved(!previousSavedState);
    try {
      const apiEndpoint = previousSavedState
        ? APIS.UNSAVE_SHORT
        : APIS.SAVE_SHORT;
      await putAPI(apiEndpoint, { id: short.id });
    } catch (error) {
      console.error("Save error:", error);
      setIsSaved(previousSavedState);
    }
  };

  useEffect(() => {
    if (inView && isReady) {
      setActiveIndex(index);
    }
  }, [inView, index, setActiveIndex, isReady]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (inView && isReady) {
      video.muted = true;
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      }
    } else {
      video.pause();
      setIsPlaying(false);
      setProgress(0);
      setIsLoading(false);
    }
  }, [inView, isReady]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !inView || isDragging) return;

    const update = () => {
      if (!video.duration) return;
      setProgress((video.currentTime / video.duration) * 100);
    };

    video.addEventListener("timeupdate", update);
    return () => video.removeEventListener("timeupdate", update);
  }, [inView, isDragging]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const video = videoRef.current;
    if (!video) return;
    const seekTo = (parseFloat(e.target.value) / 100) * video.duration;
    video.currentTime = seekTo;
    setProgress(parseFloat(e.target.value));
  };

  return (
    <div
      ref={(el) => {
        shortRefs.current[index] = el;
        ref(el);
      }}
      className="snap-start flex items-center justify-center"
      style={{ height: `calc(100dvh - ${headerHeight})` }}
    >
      <div className="relative w-full lg:max-w-[420px] h-[95%] lg:h-[90%] rounded-xl overflow-hidden bg-black group/container">
        <div
          onClick={togglePlay}
          className="w-full h-full cursor-pointer relative"
        >
          <video
            ref={videoRef}
            src={short.videoUrl}
            poster={short.imageUrl}
            playsInline
            loop
            muted
            preload="auto"
            className="w-full h-full object-cover"
            onLoadStart={() => setIsLoading(true)}
            onWaiting={() => setIsLoading(true)}
            onPlaying={() => {
              setIsLoading(false);
              setIsPlaying(true);
            }}
            onCanPlay={() => setIsLoading(false)}
          />
        </div>

        {/* LOADING SPINNER */}
        {isLoading && inView && isReady && (
          <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none bg-black/20">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-white"></div>
          </div>
        )}

        {/* PLAY ICON */}
        {!isPlaying && !isLoading && inView && isReady && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10 bg-black/10">
            <div className="w-16 h-16 rounded-full flex items-center justify-center">
              <Play className="text-white fill-white translate-x-1" size={32} />
            </div>
          </div>
        )}

        {/* SEEK BAR */}
        <div className="absolute bottom-0 left-0 right-0 h-6 flex items-end group/slider z-30 px-1">
          <input
            type="range"
            min="0"
            max="100"
            step="0.1"
            value={progress}
            onMouseDown={() => setIsDragging(true)}
            onMouseUp={() => setIsDragging(false)}
            onChange={handleSeek}
            className="w-full appearance-none bg-transparent cursor-pointer relative z-10 h-[3px] group-hover/slider:h-[6px] transition-all duration-150 [&::-webkit-slider-runnable-track]:bg-transparent [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-red-600 [&::-webkit-slider-thumb]:opacity-0 group-hover/slider:[&::-webkit-slider-thumb]:opacity-100"
            style={{
              background: `linear-gradient(to right, #dc2626 ${progress}%, rgba(255,255,255,0.2) ${progress}%)`,
            }}
          />
        </div>

        {/* INFO OVERLAY */}
        <div className="absolute bottom-10 left-4 z-10 text-white pointer-events-none w-[70%]">
          <div className="flex items-center gap-3">
            {/* --- Updated Avatar Logic --- */}
            <div className="relative w-11 h-11 shrink-0">
              {userImage ? (
                <Image
                  src={userImage}
                  alt={short.location}
                  fill
                  className="rounded-full border border-white object-cover pointer-events-auto"
                />
              ) : (
                <div className="w-full h-full rounded-full bg-[#073A56] border border-white/20 flex items-center justify-center text-white pointer-events-auto">
                  {initial ? (
                    <span className="text-sm font-bold">{initial}</span>
                  ) : (
                    <User size={20} />
                  )}
                </div>
              )}
            </div>

            <div className="flex flex-col gap-0.5 shadow-black drop-shadow-md">
              <div className="font-bold text-sm line-clamp-1">
                {short.title}
              </div>
              <div className="text-xs opacity-90 font-medium">
                {short.location}
              </div>
            </div>
          </div>
        </div>

        {/* ACTION BUTTONS */}
        <div className="absolute right-4 bottom-24 z-20 flex flex-col gap-5">
          {token && (
            <ActionButton
              icon={
                <ThumbsUp
                  size={26}
                  className={
                    isLiked ? "fill-blue-500 text-blue-500" : "text-white"
                  }
                />
              }
              label={`${likeCount}`}
              onClick={handleLike}
              isActive={isLiked}
            />
          )}

          <ActionButton
            icon={<Eye size={26} className="text-white" />}
            label={`${short.viewsCount}`}
            onClick={() => console.log("Open viewsCount")}
          />
          {token && (
            <ActionButton
              icon={
                <Bookmark
                  size={26}
                  className={
                    isSaved ? "fill-yellow-400 text-yellow-400" : "text-white"
                  }
                />
              }
              label={isSaved ? "Saved" : "Save"}
              onClick={handleSave}
              isActive={isSaved}
            />
          )}

          <ActionButton
            icon={<Share2 size={26} className="text-white" />}
            label="Share"
            onClick={() => console.log("Share")}
          />
        </div>
      </div>
    </div>
  );
}

interface ActionButtonProps {
  icon: React.ReactNode;
  label: string;
  onClick?: () => void;
  isActive?: boolean;
}

const ActionButton = ({
  icon,
  label,
  onClick,
  isActive,
}: ActionButtonProps) => (
  <button
    onClick={(e) => {
      e.stopPropagation();
      onClick?.();
    }}
    className="flex flex-col items-center gap-1.5 group active:scale-90 transition-transform"
  >
    <div
      className={`w-[48px] h-[48px] rounded-full backdrop-blur-md flex items-center justify-center border border-white/20 group-hover:bg-black/40 shadow-lg transition-colors ${
        isActive ? "bg-black/40" : "bg-black/20"
      }`}
    >
      {icon}
    </div>
    <span className="text-[11px] text-white font-semibold shadow-black drop-shadow-sm">
      {label}
    </span>
  </button>
);

interface NavButtonProps {
  onClick: () => void;
  disabled: boolean;
  icon: React.ReactNode;
}

const NavButton = ({ onClick, disabled, icon }: NavButtonProps) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className={`w-[56px] h-[56px] rounded-full bg-gray-100 flex items-center justify-center transition ${
      disabled ? "opacity-30" : "hover:scale-110"
    }`}
  >
    {icon}
  </button>
);
