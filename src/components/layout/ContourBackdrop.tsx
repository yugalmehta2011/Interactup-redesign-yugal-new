import React from "react";

export const ContourBackdrop: React.FC = () => (
  <svg
    className="contours absolute inset-0 w-full h-full opacity-35 pointer-events-none"
    viewBox="0 0 600 420"
    fill="none"
    aria-hidden="true"
  >
    <path d="M-40 340 C90 250, 210 380, 340 270 C460 170, 540 260, 650 180" stroke="#2248FC" strokeWidth="1.35" />
    <path d="M-40 290 C110 190, 230 330, 360 215 C470 120, 550 205, 650 125" stroke="#2248FC" strokeWidth="1.15" />
    <path d="M-40 240 C130 140, 250 275, 380 160 C485 75, 565 155, 650 75" stroke="#CEFC38" strokeWidth="1" />
    <path d="M-40 190 C140 95, 265 225, 395 110 C500 35, 580 105, 650 30" stroke="#2248FC" strokeWidth="0.9" />
    <path d="M-40 390 C100 310, 230 410, 370 325 C490 245, 560 315, 650 245" stroke="#CEFC38" strokeWidth="0.85" />
  </svg>
);
