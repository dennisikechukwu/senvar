/**
 * Senvar horizontal logo, inlined from the brand kit's flat SVG master
 * (02_Logos/SVG/senvar-horizontal-*.svg). Colour follows `currentColor`
 * so one component works on any surface.
 */
type LogoProps = {
  className?: string;
  /** Accessible name. Pass `null` when the surrounding link already names it. */
  title?: string | null;
};

const SYMBOL =
  "M48 0H144V42H60L36 60H136V116L88 154H0V112H80L104 94H8V32Z";

const GLYPHS: { d: string; x: number }[] = [
  {
    x: 0,
    d: "M557 -30Q357 -30 232.0 60.0Q107 150 80 313L326 351Q345 271 410.0 225.0Q475 179 574 179Q661 179 708.5 213.5Q756 248 756 308Q756 345 738.5 367.5Q721 390 662.0 411.0Q603 432 481 464Q345 500 265.0 541.5Q185 583 150.0 640.0Q115 697 115 778Q115 879 168.0 954.0Q221 1029 316.0 1069.5Q411 1110 540 1110Q666 1110 763.5 1071.0Q861 1032 921.0 960.0Q981 888 995 791L749 747Q740 816 686.5 856.0Q633 896 544 901Q459 906 407.0 875.5Q355 845 355 790Q355 759 376.0 737.0Q397 715 460.5 693.0Q524 671 650 639Q779 606 856.5 563.5Q934 521 968.5 462.0Q1003 403 1003 319Q1003 156 884.5 63.0Q766 -30 557 -30Z",
  },
  {
    x: 1055.973,
    d: "M631 -30Q467 -30 343.0 41.0Q219 112 149.5 238.0Q80 364 80 528Q80 705 148.0 835.5Q216 966 337.0 1038.0Q458 1110 617 1110Q785 1110 902.5 1031.5Q1020 953 1077.0 810.0Q1134 667 1120 473H881V561Q880 737 819.0 818.0Q758 899 627 899Q479 899 407.0 807.5Q335 716 335 540Q335 376 407.0 286.0Q479 196 617 196Q706 196 770.5 235.5Q835 275 870 350L1108 278Q1046 132 916.5 51.0Q787 -30 631 -30ZM259 473V655H1002V473Z",
  },
  {
    x: 2232.946,
    d: "M887 0V520Q887 571 880.0 633.0Q873 695 847.5 752.5Q822 810 771.5 847.0Q721 884 635 884Q589 884 544.0 869.0Q499 854 462.5 817.5Q426 781 404.0 717.5Q382 654 382 555L239 616Q239 754 292.5 866.0Q346 978 450.0 1044.5Q554 1111 706 1111Q826 1111 904.0 1071.0Q982 1031 1028.0 969.0Q1074 907 1096.0 837.0Q1118 767 1124.5 704.5Q1131 642 1131 603V0ZM138 0V1080H353V745H382V0Z",
  },
  {
    x: 3456.919,
    d: "M432 0 40 1080H281L553 297L824 1080H1066L674 0Z",
  },
  {
    x: 4535.892,
    d: "M442 -30Q325 -30 244.0 14.5Q163 59 121.5 133.0Q80 207 80 296Q80 374 106.0 436.5Q132 499 186.0 544.5Q240 590 326 619Q391 640 478.5 657.0Q566 674 668.5 688.5Q771 703 883 720L797 671Q798 783 747.0 836.0Q696 889 575 889Q502 889 434.0 855.0Q366 821 339 738L119 807Q159 944 271.5 1027.0Q384 1110 575 1110Q719 1110 828.5 1063.0Q938 1016 991 909Q1020 852 1026.0 792.5Q1032 733 1032 663V0H821V234L856 196Q783 79 685.5 24.5Q588 -30 442 -30ZM490 162Q572 162 630.0 191.0Q688 220 722.5 262.0Q757 304 769 341Q788 387 790.5 446.5Q793 506 793 543L867 521Q758 504 680.0 491.0Q602 478 546.0 466.5Q490 455 447 441Q405 426 376.0 406.0Q347 386 331.5 360.0Q316 334 316 299Q316 259 336.0 228.5Q356 198 394.5 180.0Q433 162 490 162Z",
  },
  {
    x: 5660.865,
    d: "M140 0V1080H353V817L327 851Q347 905 380.5 949.5Q414 994 461 1023Q501 1050 549.5 1065.5Q598 1081 649.0 1084.5Q700 1088 748 1080V855Q700 869 637.5 864.0Q575 859 525 829Q475 802 443.5 760.0Q412 718 397.0 664.5Q382 611 382 549V0Z",
  },
];

export function Logo({ className, title = "Senvar" }: LogoProps) {
  return (
    <svg
      // Cropped from the master's 700×210 canvas to the artwork bounds.
      viewBox="24 31 640 154"
      className={className}
      fill="currentColor"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title ?? undefined}
      focusable="false"
    >
      <path d={SYMBOL} transform="translate(24 31)" />
      <g transform="translate(188 153) scale(0.074 -0.074)">
        {GLYPHS.map((glyph) => (
          <path key={glyph.x} d={glyph.d} transform={`translate(${glyph.x} 0)`} />
        ))}
      </g>
    </svg>
  );
}

/** The horizontal logo as an SVG string, e.g. for generated social images. */
export function logoSvg(color: string): string {
  const glyphs = GLYPHS.map((g) => `<path d="${g.d}" transform="translate(${g.x} 0)"/>`).join("");
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="24 31 640 154" fill="${color}">` +
    `<path d="${SYMBOL}" transform="translate(24 31)"/>` +
    `<g transform="translate(188 153) scale(0.074 -0.074)">${glyphs}</g></svg>`
  );
}
