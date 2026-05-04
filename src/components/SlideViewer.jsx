import { useRef } from "react";
import CollageSlide from "./CollageSlide";
import InviteSlide from "./InviteSlide";
import PhotoSlide from "./PhotoSlide";
import TextSlide from "./TextSlide";

function SlideViewer({
  slide,
  onNext,
  isLastSlide,
  onAcceptInvite,
  hasAcceptedInvite,
  selectedAnswer,
}) {
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const handleTapAdvance = (event) => {
    if (isLastSlide) {
      return;
    }

    const interactiveTarget = event.target.closest("button");

    if (!interactiveTarget) {
      onNext();
    }
  };

  const handleTouchStart = (event) => {
    touchStartX.current = event.changedTouches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    touchEndX.current = event.changedTouches[0].clientX;

    if (touchStartX.current - touchEndX.current > 40 && !isLastSlide) {
      onNext();
    }
  };

  const renderSlide = () => {
    switch (slide.type) {
      case "photo":
        return <PhotoSlide slide={slide} />;
      case "collage":
        return <CollageSlide slide={slide} />;
      case "invite":
        return (
          <InviteSlide
            hasAcceptedInvite={hasAcceptedInvite}
            onAcceptInvite={onAcceptInvite}
            selectedAnswer={selectedAnswer}
            slide={slide}
          />
        );
      case "text":
      default:
        return <TextSlide slide={slide} />;
    }
  };

  return (
    <section
      className="flex min-h-0 flex-1 flex-col"
      onClick={handleTapAdvance}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      role="presentation"
    >
      <div className="mb-4 flex items-center justify-between text-[0.72rem] uppercase tracking-[0.26em] text-rosewood/60">
        <span>3. ayımız</span>
        <span>{slide.chapter}</span>
      </div>

      <div className="flex min-h-0 flex-1 flex-col">{renderSlide()}</div>

      {!isLastSlide && (
        <p className="mt-4 text-center font-note text-xl text-dusk/90">
          Dokunarak ya da devam ile ilerleyebilirsin
        </p>
      )}
    </section>
  );
}

export default SlideViewer;
