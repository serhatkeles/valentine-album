import HTMLFlipBook from "react-pageflip";
import BookCover from "../components/photobook/BookCover";
import BookPage from "../components/photobook/BookPage";
import { photobookPages } from "../data/photobookPages";

// "Kitap" sekmesi: gerçek sayfa çevirme deneyimi (react-pageflip / StPageFlip).
// Nötr sahne zemini + ortada kitap. Telefonda tek sayfa (usePortrait), geniş
// ekranda iki sayfalık spread. Fotoğraf kahraman, dekorasyon yok.
//
// isActive: StPageFlip boyutu mount anında ölçer; sekme gizliyken (display:none)
// mount olursa 0 ölçer. Bu yüzden kitabı yalnızca sekme görünürken render edip
// remount ediyoruz (aktif olunca doğru ölçülür).
function PhotobookTab({ isActive = true }) {
  let pageNumber = 0;

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#ece7de] px-4 pb-[calc(6rem+env(safe-area-inset-bottom))] pt-[calc(1.5rem+env(safe-area-inset-top))]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,rgba(60,50,40,0.14))]" />

      <div className="relative w-full max-w-[920px]">
        {isActive ? (
          <HTMLFlipBook
            width={400}
            height={533}
            size="stretch"
            minWidth={280}
            maxWidth={460}
            minHeight={370}
            maxHeight={620}
            showCover={true}
            mobileScrollSupport={true}
            maxShadowOpacity={0.5}
            drawShadow={true}
            flippingTime={700}
            useMouseEvents={true}
            className="mx-auto shadow-[0_30px_60px_rgba(45,38,30,0.32)]"
          >
            {photobookPages.map((page, index) => {
              if (page.type === "cover" || page.type === "back") {
                return <BookCover key={index} page={page} />;
              }
              pageNumber += 1;
              return <BookPage key={index} page={page} number={pageNumber} />;
            })}
          </HTMLFlipBook>
        ) : null}
      </div>

      <p className="relative mt-6 flex items-center gap-2 text-[0.72rem] font-medium uppercase tracking-[0.22em] text-[#8a8071]">
        <span aria-hidden="true">‹</span>
        sayfaları çevirmek için kaydır
        <span aria-hidden="true">›</span>
      </p>
    </div>
  );
}

export default PhotobookTab;
