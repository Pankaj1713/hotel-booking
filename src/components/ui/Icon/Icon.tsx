import Image from "next/image";
import React from "react";

interface IconProps {
  src: string;
  alt?: string;
  w?: number;
  h?: number;
  className?: string;
}

export const Icon: React.FC<IconProps> = ({
  src,
  alt = "",
  w = 20,
  h = 20,
  className,
}) => <Image src={src} alt={alt} width={w} height={h} className={className} />;
