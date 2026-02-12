import React from 'react';
import clsx from 'clsx';
import styles from '@/styles/main.module.css';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  className?: string;
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  className, 
  children, 
  ...props 
}) => {
  const variantClass = {
    primary: styles.btnPrimary,
    secondary: styles.btnSecondary,
    outline: styles.btnOutline,
  }[variant];

  return (
    <button 
      className={clsx(styles.btn, variantClass, className)} 
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
