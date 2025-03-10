import React from "react";
import styles from "./Card.module.css";

interface CardProps {
  children: any;
  className: any;
  onClick?: any;
  onMouseEnter?: any;
  onMouseLeave?: any;
}
export const Card: React.FC<CardProps> = ({
  children,
  className,
  onClick,
  onMouseEnter,
  onMouseLeave,
}) => {
  return (
    <div
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className={`bg-[#FFFFFF] ${styles.card} ${className}`}
    >
      {children}
    </div>
  );
};
