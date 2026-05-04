function ProgressDots({ total, currentIndex, onSelect }) {
  return (
    <div
      className="radius-pill flex items-center gap-2 border border-white/65 bg-white/60 px-3 py-2 shadow-soft"
      aria-label="Slayt ilerleme göstergesi"
    >
      {Array.from({ length: total }, (_, index) => {
        const isActive = index === currentIndex;

        return (
          <button
            key={index}
            type="button"
            onClick={() => onSelect(index)}
            aria-label={`Slayt ${index + 1}`}
            aria-current={isActive ? "true" : "false"}
            className={`radius-pill transition focus:outline-none focus:ring-2 focus:ring-rosewood/40 ${
              isActive
                ? "h-2.5 w-6 bg-rosewood"
                : "h-2.5 w-2.5 bg-rosewood/25 hover:bg-rosewood/45"
            }`}
          />
        );
      })}
    </div>
  );
}

export default ProgressDots;
