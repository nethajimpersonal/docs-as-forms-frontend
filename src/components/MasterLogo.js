import React from 'react';

export const MASTER_LOGO_SRC = `${process.env.PUBLIC_URL || ''}/master-logo.jpg`;
export const MASTER_LOGO_WATERMARK_SRC = `${process.env.PUBLIC_URL || ''}/master-logo-png.png`;

const MasterLogo = ({ className = '', alt = 'Organization logo' }) => {
  const classes = ['master-logo', className].filter(Boolean).join(' ');

  return (
    <img
      className={classes}
      src={MASTER_LOGO_SRC}
      alt={alt}
      decoding="async"
    />
  );
};

export default MasterLogo;