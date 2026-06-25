import React from 'react';

interface ImagePlaceholderProps {
  height?: string;        // e.g. "h-[320px]"
  width?: string;         // default "w-full"
  rounded?: string;       // default "rounded-2xl"
  gradient?: string;      // Tailwind gradient string
  className?: string;
}

const ImagePlaceholder: React.FC<ImagePlaceholderProps> = ({
  height = "h-[320px]",
  width = "w-full",
  rounded = "rounded-2xl",
  gradient = "bg-gradient-to-br from-[#E8D5BF] to-[#C2713A]",
  className = "",
}) => {
  return (
    <div
      className={`${width} ${height} ${rounded} ${gradient} opacity-80 ${className}`}
    />
  );
};

export default ImagePlaceholder;
