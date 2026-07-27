import { forwardRef } from "react";
import PhotoFrame from "./PhotoFrame";

// Ön/arka kapak. showCover ile sert kapak gibi render olur → forwardRef şart.
// Ön kapak: tam-bleed fotoğraf + ince başlık şeridi. Arka kapak: sade.
const BookCover = forwardRef(function BookCover({ page }, ref) {
  if (page.type === "back") {
    return (
      <div
        ref={ref}
        data-density="hard"
        className="flex h-full w-full flex-col items-center justify-center bg-[#2a2320] px-6 text-center"
      >
        <div className="h-[1px] w-10 bg-[#c9a24b]" />
        <p className="mt-4 font-serif text-2xl text-[#f3ead9]">{page.title}</p>
        <div className="mt-4 h-[1px] w-10 bg-[#c9a24b]" />
      </div>
    );
  }

  return (
    <div
      ref={ref}
      data-density="hard"
      className="relative h-full w-full overflow-hidden bg-[#2a2320]"
    >
      <PhotoFrame
        src={page.photo}
        alt={page.title}
        className="absolute inset-0 h-full w-full"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(20,16,14,0.15),rgba(20,16,14,0.05)_40%,rgba(20,16,14,0.78))]" />
      <div className="absolute inset-x-0 bottom-0 p-6 text-center">
        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.34em] text-[#e7cfa0]">
          {page.subtitle}
        </p>
        <h2 className="mt-2 font-serif text-3xl leading-tight text-white">
          {page.title}
        </h2>
      </div>
    </div>
  );
});

export default BookCover;
