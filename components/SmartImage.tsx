import React from 'react';

interface SmartImageProps {
  src?: string;
  alt: string;
  loading?: boolean;
  className?: string;
  fallbackIcon?: React.ReactNode;
}

export const SmartImage: React.FC<SmartImageProps> = ({ src, alt, loading, className, fallbackIcon }) => {
  if (loading) {
    return (
      <div className={`animate-pulse bg-white/10 flex items-center justify-center ${className}`}>
        <div className="text-white/30 text-xs">Generating AI Asset...</div>
      </div>
    );
  }

  if (!src) {
    return (
      <div className={`bg-white/5 flex items-center justify-center border border-white/10 ${className}`}>
        {fallbackIcon || <span className="text-white/50 text-xs">No Asset</span>}
      </div>
    );
  }

  return <img src={src} alt={alt} className={`object-cover ${className}`} />;
};