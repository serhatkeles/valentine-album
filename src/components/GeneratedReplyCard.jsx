import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

function loadImage(src) {
  return new Promise((resolve, reject) => {
    if (!src) {
      resolve(null);
      return;
    }

    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error(`Failed to load image: ${src}`));
    image.src = src;
  });
}

async function createReplyImage({ answer, shareCard }) {
  if (typeof document === "undefined") {
    return null;
  }

  if (document.fonts?.ready) {
    await document.fonts.ready;
  }

  const canvas = document.createElement("canvas");
  const width = 1080;
  const height = 1350;

  canvas.width = width;
  canvas.height = height;

  const context = canvas.getContext("2d");

  if (!context) {
    return null;
  }

  let loadedImage = null;

  try {
    loadedImage = await loadImage(shareCard.image);
  } catch {
    loadedImage = null;
  }

  const backgroundGradient = context.createLinearGradient(0, 0, width, height);
  backgroundGradient.addColorStop(0, "#fff8f4");
  backgroundGradient.addColorStop(0.5, "#f4e2e6");
  backgroundGradient.addColorStop(1, "#ead6df");
  context.fillStyle = backgroundGradient;
  context.fillRect(0, 0, width, height);

  const glowGradient = context.createRadialGradient(190, 170, 20, 190, 170, 420);
  glowGradient.addColorStop(0, "rgba(255,255,255,0.98)");
  glowGradient.addColorStop(1, "rgba(255,255,255,0)");
  context.fillStyle = glowGradient;
  context.fillRect(0, 0, width, height);

  const sideGlow = context.createRadialGradient(880, 300, 10, 880, 300, 300);
  sideGlow.addColorStop(0, "rgba(214,168,184,0.34)");
  sideGlow.addColorStop(1, "rgba(214,168,184,0)");
  context.fillStyle = sideGlow;
  context.fillRect(0, 0, width, height);

  for (let index = 0; index < 90; index += 1) {
    const x = Math.random() * width;
    const y = Math.random() * height;
    const alpha = 0.025 + Math.random() * 0.03;
    context.fillStyle = `rgba(91, 45, 64, ${alpha})`;
    context.fillRect(x, y, 2, 2);
  }

  const frameX = 68;
  const frameY = 70;
  const frameWidth = 944;
  const frameHeight = 1210;
  const frameRadius = 56;

  context.save();
  context.beginPath();
  context.moveTo(frameX + frameRadius, frameY);
  context.lineTo(frameX + frameWidth - frameRadius, frameY);
  context.quadraticCurveTo(frameX + frameWidth, frameY, frameX + frameWidth, frameY + frameRadius);
  context.lineTo(frameX + frameWidth, frameY + frameHeight - frameRadius);
  context.quadraticCurveTo(
    frameX + frameWidth,
    frameY + frameHeight,
    frameX + frameWidth - frameRadius,
    frameY + frameHeight,
  );
  context.lineTo(frameX + frameRadius, frameY + frameHeight);
  context.quadraticCurveTo(frameX, frameY + frameHeight, frameX, frameY + frameHeight - frameRadius);
  context.lineTo(frameX, frameY + frameRadius);
  context.quadraticCurveTo(frameX, frameY, frameX + frameRadius, frameY);
  context.closePath();
  context.clip();

  if (loadedImage) {
    const imageRatio = loadedImage.width / loadedImage.height;
    const frameRatio = frameWidth / frameHeight;

    let drawWidth = frameWidth;
    let drawHeight = frameHeight;

    if (imageRatio > frameRatio) {
      drawHeight = frameHeight;
      drawWidth = drawHeight * imageRatio;
    } else {
      drawWidth = frameWidth;
      drawHeight = drawWidth / imageRatio;
    }

    const objectPosition = shareCard.objectPosition || "center center";
    const [xPosition = "center", yPosition = "center"] = objectPosition.split(" ");

    const horizontalOffsetMap = {
      left: 0,
      center: (frameWidth - drawWidth) / 2,
      right: frameWidth - drawWidth,
    };
    const verticalOffsetMap = {
      top: 0,
      center: (frameHeight - drawHeight) / 2,
      bottom: frameHeight - drawHeight,
    };

    const offsetX = horizontalOffsetMap[xPosition] ?? horizontalOffsetMap.center;
    const offsetY = verticalOffsetMap[yPosition] ?? verticalOffsetMap.center;

    context.drawImage(
      loadedImage,
      frameX + offsetX,
      frameY + offsetY,
      drawWidth,
      drawHeight,
    );
  } else {
    const photoGradient = context.createLinearGradient(0, 0, 0, 460);
    photoGradient.addColorStop(0, "#f7ebe8");
    photoGradient.addColorStop(0.55, "#f2dddf");
    photoGradient.addColorStop(1, "#ead4da");
    context.fillStyle = photoGradient;
    context.fillRect(frameX, frameY, frameWidth, frameHeight);
  }

  const overlayGradient = context.createLinearGradient(
    frameX,
    frameY,
    frameX + frameWidth,
    frameY + frameHeight,
  );
  overlayGradient.addColorStop(0, "rgba(255,250,246,0.18)");
  overlayGradient.addColorStop(0.34, "rgba(227,187,198,0.16)");
  overlayGradient.addColorStop(0.68, "rgba(144,87,107,0.18)");
  overlayGradient.addColorStop(1, "rgba(40,26,34,0.34)");
  context.fillStyle = overlayGradient;
  context.fillRect(frameX, frameY, frameWidth, frameHeight);

  const veilGradient = context.createRadialGradient(
    frameX + frameWidth * 0.5,
    frameY + frameHeight * 0.5,
    40,
    frameX + frameWidth * 0.5,
    frameY + frameHeight * 0.5,
    frameWidth * 0.7,
  );
  veilGradient.addColorStop(0, "rgba(255, 244, 239, 0.08)");
  veilGradient.addColorStop(0.56, "rgba(211, 164, 179, 0.12)");
  veilGradient.addColorStop(1, "rgba(41, 26, 34, 0.16)");
  context.fillStyle = veilGradient;
  context.fillRect(frameX, frameY, frameWidth, frameHeight);

  const textSupportGradient = context.createLinearGradient(
    frameX,
    frameY + frameHeight * 0.3,
    frameX,
    frameY + frameHeight * 0.72,
  );
  textSupportGradient.addColorStop(0, "rgba(66, 38, 49, 0)");
  textSupportGradient.addColorStop(0.5, "rgba(66, 38, 49, 0.14)");
  textSupportGradient.addColorStop(1, "rgba(66, 38, 49, 0)");
  context.fillStyle = textSupportGradient;
  context.fillRect(frameX, frameY + frameHeight * 0.3, frameWidth, frameHeight * 0.42);
  context.restore();

  context.strokeStyle = "rgba(255,255,255,0.72)";
  context.lineWidth = 2.5;
  context.beginPath();
  context.moveTo(frameX + frameRadius, frameY);
  context.lineTo(frameX + frameWidth - frameRadius, frameY);
  context.quadraticCurveTo(frameX + frameWidth, frameY, frameX + frameWidth, frameY + frameRadius);
  context.lineTo(frameX + frameWidth, frameY + frameHeight - frameRadius);
  context.quadraticCurveTo(
    frameX + frameWidth,
    frameY + frameHeight,
    frameX + frameWidth - frameRadius,
    frameY + frameHeight,
  );
  context.lineTo(frameX + frameRadius, frameY + frameHeight);
  context.quadraticCurveTo(frameX, frameY + frameHeight, frameX, frameY + frameHeight - frameRadius);
  context.lineTo(frameX, frameY + frameRadius);
  context.quadraticCurveTo(frameX, frameY, frameX + frameRadius, frameY);
  context.closePath();
  context.stroke();

  context.textAlign = "center";
  context.save();
  context.shadowColor = "rgba(28, 14, 22, 0.34)";
  context.shadowBlur = 14;
  context.shadowOffsetY = 8;
  context.strokeStyle = "rgba(255, 250, 246, 0.18)";
  context.lineWidth = 4;
  context.lineJoin = "round";
  context.font = '700 120px "Cormorant Garamond", serif';
  const accentText = shareCard.accentLabel || "EVET";
  const accentY = frameY + frameHeight * 0.54;
  context.strokeText(accentText, width / 2, accentY);
  const textGradient = context.createLinearGradient(
    width / 2 - 240,
    accentY - 100,
    width / 2 + 240,
    accentY + 14,
  );
  textGradient.addColorStop(0, "#fff7f1");
  textGradient.addColorStop(0.52, "#f2d3dc");
  textGradient.addColorStop(1, "#d49aaa");
  context.fillStyle = textGradient;
  context.fillText(accentText, width / 2, accentY);
  context.restore();

  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), "image/png");
  });
}

function GeneratedReplyCard({ answer, shareCard }) {
  const [imageBlob, setImageBlob] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [feedback, setFeedback] = useState("");
  const [isPreparing, setIsPreparing] = useState(true);

  const canShare = useMemo(
    () => typeof navigator !== "undefined" && typeof navigator.share === "function",
    [],
  );
  const canCopyImage = useMemo(
    () =>
      typeof navigator !== "undefined" &&
      Boolean(navigator.clipboard?.write) &&
      typeof window !== "undefined" &&
      typeof window.ClipboardItem !== "undefined",
    [],
  );

  useEffect(() => {
    let isMounted = true;
    let objectUrl = "";

    const generateImage = async () => {
      setIsPreparing(true);
      setFeedback("");
      setImageBlob(null);
      setPreviewUrl("");

      const blob = await createReplyImage({ answer, shareCard });

      if (!isMounted) {
        return;
      }

      if (!blob) {
        setIsPreparing(false);
        return;
      }

      objectUrl = URL.createObjectURL(blob);
      setImageBlob(blob);
      setPreviewUrl(objectUrl);
      setIsPreparing(false);
    };

    generateImage();

    return () => {
      isMounted = false;

      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [answer, shareCard]);

  const handleDownload = () => {
    if (!previewUrl) {
      return;
    }

    const anchor = document.createElement("a");
    anchor.href = previewUrl;
    anchor.download = shareCard.fileName;
    anchor.click();
    setFeedback("Görsel indirilmeye hazır.");
  };

  const handleCopy = async () => {
    if (!imageBlob || !canCopyImage) {
      return;
    }

    try {
      await navigator.clipboard.write([
        new window.ClipboardItem({
          [imageBlob.type]: imageBlob,
        }),
      ]);
      setFeedback("Görsel panoya kopyalandı.");
    } catch {
      setFeedback("Panoya kopyalama bu cihazda açık değil.");
    }
  };

  const handleShare = async () => {
    if (!imageBlob || !canShare) {
      return;
    }

    const file = new File([imageBlob], shareCard.fileName, {
      type: imageBlob.type,
    });

    try {
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({
          title: shareCard.title,
          text: shareCard.shareText,
          files: [file],
        });
        return;
      }

      await navigator.share({
        title: shareCard.title,
        text: shareCard.shareText,
      });
    } catch {
      setFeedback("Paylaşım iptal edildi veya desteklenmedi.");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="radius-panel mt-5 overflow-hidden border border-white/70 bg-[linear-gradient(145deg,rgba(255,255,255,0.76),rgba(246,226,232,0.86))] p-5 shadow-soft backdrop-blur-md"
    >
      <p className="font-note text-2xl text-dusk">Cevap kartı hazır</p>

      <div className="radius-card mt-4 overflow-hidden shadow-soft">
        {previewUrl ? (
          <img
            src={previewUrl}
            alt="Evet cevabı için oluşturulan paylaşım kartı"
            className="h-auto w-full"
          />
        ) : (
          <div className="flex aspect-[4/5] items-center justify-center bg-[linear-gradient(180deg,#fff8f4,#f3dee3)]">
            <p className="font-note text-3xl text-dusk">
              {isPreparing ? "Görsel hazırlanıyor..." : "Önizleme hazır değil"}
            </p>
          </div>
        )}
      </div>

      <div className="mt-4 grid gap-3">
        {canShare && (
          <button
            type="button"
            onClick={handleShare}
            disabled={!imageBlob}
            className="radius-pill bg-rosewood px-5 py-3.5 font-body text-base text-white shadow-soft transition hover:bg-[#6f4050] disabled:cursor-not-allowed disabled:opacity-60"
          >
            Paylaş
          </button>
        )}

        <button
          type="button"
          onClick={handleDownload}
          disabled={!previewUrl}
          className="radius-pill border border-rosewood/20 bg-white px-5 py-3.5 font-body text-base text-rosewood transition hover:bg-[#fff8f6] disabled:cursor-not-allowed disabled:opacity-60"
        >
          Görseli indir
        </button>

        {canCopyImage && (
          <button
            type="button"
            onClick={handleCopy}
            disabled={!imageBlob}
            className="radius-pill border border-rosewood/20 bg-white px-5 py-3.5 font-body text-base text-rosewood transition hover:bg-[#fff8f6] disabled:cursor-not-allowed disabled:opacity-60"
          >
            Panoya kopyala
          </button>
        )}
      </div>

      {feedback && (
        <p className="mt-3 text-center font-body text-sm leading-6 text-berry/75">
          {feedback}
        </p>
      )}
    </motion.div>
  );
}

export default GeneratedReplyCard;
