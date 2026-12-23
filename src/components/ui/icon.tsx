const ICONS = {
  "arrow-right": "M4 12H20M13 19L20 12L13 5",
  "arrow-left": "M20 12H4M11 19L4 12L11 5",
  plus: "M12 5V19M5 12H19",
  minus: "M5 12H19",
  close: "M6 6L18 18M18 6L6 18",
  test: "M8 5.5H5V20H19V5.5H16M9 13L11 15L15 11M8 4H16V7H8V4Z",
  map: "M6 4V20M6 5H17L14.5 9L17 13H6",
  chart: "M5 20V11M12 20V4M19 20V14",
  user: "M5 20C6 16 9 15 12 15C15 15 18 16 19 20M12 12C13.0609 12 14.0783 11.5786 14.8284 10.8284C15.5786 10.0783 16 9.06087 16 8C16 6.93913 15.5786 5.92172 14.8284 5.17157C14.0783 4.42143 13.0609 4 12 4C10.9391 4 9.92172 4.42143 9.17157 5.17157C8.42143 5.92172 8 6.93913 8 8C8 9.06087 8.42143 10.0783 9.17157 10.8284C9.92172 11.5786 10.9391 12 12 12Z",
  info: "M12 11V16M12 8V8.01M12 21C13.1819 21 14.3522 20.7672 15.4442 20.3149C16.5361 19.8626 17.5282 19.1997 18.364 18.364C19.1997 17.5282 19.8626 16.5361 20.3149 15.4442C20.7672 14.3522 21 13.1819 21 12C21 10.8181 20.7672 9.64778 20.3149 8.55585C19.8626 7.46392 19.1997 6.47177 18.364 5.63604C17.5282 4.80031 16.5361 4.13738 15.4442 3.68508C14.3522 3.23279 13.1819 3 12 3C9.61305 3 7.32387 3.94821 5.63604 5.63604C3.94821 7.32387 3 9.61305 3 12C3 14.3869 3.94821 16.6761 5.63604 18.364C7.32387 20.0518 9.61305 21 12 21Z",
  play: "M8 5L19 12L8 19V5Z",
  folder: "M3 7V5H9L11 7H21V19H3V7Z",
} as const;

export type IconName = keyof typeof ICONS;

// Figma에서 선 끝이 각진 아이콘이다. 나머지는 둥글다.
const SQUARE_ICONS: IconName[] = [
  "arrow-right",
  "arrow-left",
  "plus",
  "minus",
  "close",
];

export function Icon({
  name,
  size = 24,
  className,
}: {
  name: IconName;
  size?: number;
  className?: string;
}) {
  const square = SQUARE_ICONS.includes(name);
  return (
    <svg
      aria-hidden
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap={square ? "square" : "round"}
      strokeLinejoin={square ? "miter" : "round"}
      className={`shrink-0 ${className ?? ""}`}
    >
      <path d={ICONS[name]} />
    </svg>
  );
}
