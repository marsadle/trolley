import type { BarcodeFormat } from "./types";

// Map BarcodeDetector format names to Trolley's.
const DETECTOR_FORMAT: Record<string, BarcodeFormat> = {
  ean_13: "ean13",
  code_128: "code128",
  qr_code: "qr",
  upc_a: "upca",
  ean_8: "ean8",
  code_39: "code39",
  aztec: "aztec",
};

interface DetectedBarcode {
  rawValue: string;
  format: string;
}

interface BarcodeDetectorLike {
  detect(source: CanvasImageSource): Promise<DetectedBarcode[]>;
}

type BarcodeDetectorCtor = new (opts?: { formats?: string[] }) => BarcodeDetectorLike;

export function canScan(): boolean {
  return typeof window !== "undefined" && "BarcodeDetector" in window && !!navigator.mediaDevices?.getUserMedia;
}

export interface ScanResult {
  number: string;
  format: BarcodeFormat;
}

/**
 * Scan from the rear camera into the given <video>. Resolves on the first
 * detected code; call the returned stop() to cancel.
 */
export function startScan(video: HTMLVideoElement): { result: Promise<ScanResult>; stop: () => void } {
  let stopped = false;
  let stream: MediaStream | undefined;
  let timer: number | undefined;
  const stop = () => {
    stopped = true;
    if (timer) window.clearTimeout(timer);
    stream?.getTracks().forEach((t) => t.stop());
    video.srcObject = null;
  };
  const result = (async () => {
    const Ctor = (window as unknown as { BarcodeDetector: BarcodeDetectorCtor }).BarcodeDetector;
    let supported: string[] = Object.keys(DETECTOR_FORMAT);
    try {
      const fn = (Ctor as unknown as { getSupportedFormats?: () => Promise<string[]> }).getSupportedFormats;
      if (fn) supported = (await fn()).filter((f) => f in DETECTOR_FORMAT);
    } catch {
      /* keep defaults */
    }
    const detector = new Ctor({ formats: supported });
    stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" }, audio: false });
    if (stopped) {
      stop();
      throw new Error("cancelled");
    }
    video.srcObject = stream;
    video.setAttribute("playsinline", "");
    video.muted = true;
    await video.play();
    return await new Promise<ScanResult>((resolve, reject) => {
      const tick = async () => {
        if (stopped) {
          reject(new Error("cancelled"));
          return;
        }
        try {
          const codes = await detector.detect(video);
          const hit = codes.find((c) => c.format in DETECTOR_FORMAT && c.rawValue);
          if (hit) {
            stop();
            resolve({ number: hit.rawValue, format: DETECTOR_FORMAT[hit.format] });
            return;
          }
        } catch {
          /* frame not ready */
        }
        timer = window.setTimeout(tick, 200);
      };
      tick();
    });
  })();
  return { result, stop };
}
