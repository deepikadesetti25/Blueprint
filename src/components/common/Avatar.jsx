import React from 'react';

export const Avatar = ({
  name = 'User',
  size = 'md',
  src = null,
  className = '',
}) => {
  const getInitials = (userName) => {
    const parts = userName.trim().split(' ');
    if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  const sizes = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-14 h-14 text-lg',
    xl: 'w-20 h-20 text-2xl',
  };

  if (src) {
    return (
      <img
        src={src}
        alt={name}
        className={`rounded-full object-cover border border-slate-200 ${sizes[size]} ${className}`}
      />
    );
  }

  return (
    <div
      className={`rounded-full bg-blue-100 border border-blue-200 text-blue-700 font-bold flex items-center justify-center select-none ${sizes[size]} ${className}`}
    >
      {getInitials(name)}
    </div>
  );
};

export default Avatar;
