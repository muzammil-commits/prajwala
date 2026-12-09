import React from 'react';

interface OriginalPhotoProps {
  src: string;
  alt: string;
  className?: string;
}

export const OriginalPhoto: React.FC<OriginalPhotoProps> = ({
  src,
  alt,
  className = '',
}) => {
  return (
    <img
      src={src}
      alt={alt}
      loading="eager"
      decoding="sync"
      className={`w-full h-auto object-contain ${className}`}
    />
  );
};
