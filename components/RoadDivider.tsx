export default function RoadDivider() {
  return (
    <div className="w-full overflow-hidden" aria-hidden="true">
      <svg viewBox="0 0 1200 60" className="h-12 w-full" preserveAspectRatio="none">
        <path
          d="M0 40 C 300 10, 900 70, 1200 20"
          fill="none"
          stroke="#F5A623"
          strokeWidth="3"
          strokeDasharray="14 12"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
