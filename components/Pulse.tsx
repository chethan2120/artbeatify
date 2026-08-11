/** The signature mark: one painted heartbeat that draws itself in on scroll. */
export default function Pulse({ width = 220 }: { width?: number }) {
  return (
    <svg
      className="pulse reveal"
      data-reveal="pulse"
      viewBox="0 0 220 28"
      width={width}
      aria-hidden="true"
      focusable="false"
    >
      <path d="M0 20 C 18 20, 30 19, 46 19 L 62 19 L 70 8 L 80 25 L 90 3 L 101 22 L 110 15 L 122 19 C 150 19, 180 18, 220 15" />
    </svg>
  );
}
