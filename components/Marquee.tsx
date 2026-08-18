const items = [
  'Original paintings',
  'Oil, acrylic, watercolour',
  'Painted in Kolkata',
  'Shipped worldwide',
  'Commissions open',
];

/** Editorial ticker. The list is duplicated so the loop has no seam. */
export default function Marquee() {
  return (
    <div className="marquee" aria-label={items.join('. ')}>
      <div className="marquee-run" aria-hidden="true">
        {[0, 1].map((copy) => (
          <ul key={copy}>
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
