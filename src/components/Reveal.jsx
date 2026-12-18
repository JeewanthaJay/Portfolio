import React from 'react';
import { useReveal } from '../hooks';

const Reveal = ({ children, delay = 0, className = '', ...rest }) => {
  const ref = useReveal();

  return (
    <div
      ref={ref}
      className={`reveal ${className}`}
      style={{ '--reveal-delay': `${delay}ms` }}
      {...rest}
    >
      {children}
    </div>
  );
};

export default Reveal;
