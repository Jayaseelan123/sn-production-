import React from 'react';

interface LogoProps {
    className?: string;
    size?: number;
}

export default function Logo({ className = '', size = 48 }: LogoProps) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
        >
            {/* Background Hexagon Outline */}
            <path
                d="M50 5L89.5 27.5V72.5L50 95L10.5 72.5V27.5L50 5Z"
                stroke="#06b6d4"
                strokeWidth="2"
            />

            {/* Inner Hexagon with Black fill */}
            <path
                d="M50 8L86.5 29V71L50 92L13.5 71V29L50 8Z"
                fill="black"
            />

            {/* Stylized 'S' - Left side White */}
            <path
                d="M35 30H48V45H35V55H48V70H25V30H35ZM25 45V55H28V45H25Z"
                fill="white"
            />

            {/* Stylized 'N' - Right side Cyan */}
            <path
                d="M52 30H65V60L75 30H88V70H75V40L65 70H52V30Z"
                fill="#06b6d4"
            />

            {/* Hexagon Border Accents */}
            <path
                d="M50 5L89.5 27.5L50 50L10.5 27.5L50 5Z"
                stroke="#06b6d4"
                strokeOpacity="0.3"
            />
        </svg>
    );
}
