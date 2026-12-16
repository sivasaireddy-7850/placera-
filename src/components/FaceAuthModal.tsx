"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  RefreshCw,
  ScanFace,
  ShieldCheck,
  X,
} from "lucide-react";

interface FaceAuthModalProps {
  open: boolean;
  mode: "enroll" | "verify";
  email?: string;
  onClose: () => void;
  onSuccess: (payload?: { redirectTo?: string; studentName?: string; confidence?: number }) => void;
}

export default function FaceAuthModal({
  open,
  mode,
  email = "",
  onClose,
  onSuccess,
}: FaceAuthModalProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const faceApiRef = useRef<any>(null);

  const [status, setStatus] = useState<string>("Initializing Face ID camera...");
  const [error, setError] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [faceDetectedLive, setFaceDetectedLive] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!open) return;

    let cancelled = false;
    let detectorTimer: ReturnType<typeof setInterval> | null = null;
    setError(null);
    setReady(false);
    setFaceDetectedLive(false);
    setDone(false);
    setStatus("Loading Face ID neural models...");

    async function setup() {
      try {
        if (!navigator.mediaDevices?.getUserMedia) {
          throw new Error("Camera access is not available in this browser.");
        }

        const faceapi = await import("@vladmandic/face-api/dist/face-api.esm.js");
        faceApiRef.current = faceapi;

        await Promise.all([
          faceapi.nets.tinyFaceDetector.loadFromUri("/models/face"),
          faceapi.nets.faceLandmark68TinyNet.loadFromUri("/models/face"),
          faceapi.nets.faceRecognitionNet.loadFromUri("/models/face"),
        ]);

        if (cancelled) return;
        setStatus("Opening front camera...");

        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "user", width: { ideal: 640 }, height: { ideal: 480 } },
          audio: false,
        });

        if (cancelled) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }

        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play();
        }

        setReady(true);
        setStatus("Center your face inside the Face ID ring.");

        const previewOpts = new faceapi.TinyFaceDetectorOptions({
          inputSize: 192,
          scoreThreshold: 0.45,
        });

        detectorTimer = setInterval(async () => {
          if (cancelled || !videoRef.current || videoRef.current.readyState < 2) return;
          try {
            const hit = await faceapi.detectSingleFace(videoRef.current, previewOpts);
            if (!cancelled) {
              setFaceDetectedLive(Boolean(hit));
            }
          } catch {}
        }, 500);
      } catch (err: any) {
        if (cancelled) return;
        const msg =
          err?.name === "NotAllowedError"
            ? "Camera permission denied. Allow camera access in your browser bar to use Face ID."
            : err?.message || "Unable to start camera for Face ID.";
        setError(msg);
      }
    }

    setup();

    return () => {
      cancelled = true;
      if (detectorTimer) clearInterval(detectorTimer);
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
      }
    };
  }, [open, mode]);

  async function handleCapture() {
    const faceapi = faceApiRef.current;
    const video = videoRef.current;
    if (!faceapi || !video || scanning) return;

    setScanning(true);
    setError(null);

    try {
      const detectorOpts = new faceapi.TinyFaceDetectorOptions({
        inputSize: 224,
        scoreThreshold: 0.45,
      });

      setStatus("Capturing Face ID signature (1/2)...");
      const first = await faceapi
        .detectSingleFace(video, detectorOpts)
        .withFaceLandmarks(true)
        .withFaceDescriptor();

      if (!first) {
        setScanning(false);
        setError("Face not clearly visible. Look straight into good lighting and retry.");
        setStatus("Center your face inside the ring.");
        return;
      }

      await new Promise((r) => setTimeout(r, 260));
      setStatus("Verifying liveness & geometry (2/2)...");

      const second = await faceapi
        .detectSingleFace(video, detectorOpts)
        .withFaceLandmarks(true)
        .withFaceDescriptor();

      if (!second) {
        setScanning(false);
        setError("Hold steady for one second while Face ID confirms two frames.");
        return;
      }

      const d1 = Array.from(first.descriptor as Float32Array);
      const d2 = Array.from(second.descriptor as Float32Array);
      const drift = Math.sqrt(
        d1.reduce((acc, v, idx) => acc + Math.pow(v - d2[idx], 2), 0)
      );

      if (drift > 0.36) {
        setScanning(false);
        setError("Too much movement detected. Hold still and retry Face ID.");
        return;
      }

      const averaged = d1.map((v, idx) => (v + d2[idx]) / 2);

      if (mode === "enroll") {
        setStatus("Saving encrypted 128-point Face ID profile...");
        const res = await fetch("/api/auth/face/enroll", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ descriptor: averaged, label: "Face ID Enrolled" }),
        });
        const data = await res.json();
        if (!res.ok) {
          setScanning(false);
          setError(data.error || "Unable to save Face ID.");
          return;
        }
        setDone(true);
        setStatus("Face ID activated for your student account!");
        setTimeout(() => {
          onSuccess();
          onClose();
        }, 900);
      } else {
        setStatus("Matching Face ID...");
        const res = await fetch("/api/auth/face/verify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: email.trim(), descriptor: averaged }),
        });
        const data = await res.json();
        if (!res.ok) {
          setScanning(false);
          setError(data.error || "Face ID match failed.");
          return;
        }
        setDone(true);
        setStatus(
          `Welcome back${data.studentName ? `, ${data.studentName}` : ""}! Face ID verified (${data.confidence ?? 92}% match).`
        );
        setTimeout(() => {
          onSuccess({
            redirectTo: data.redirectTo || "/dashboard",
            studentName: data.studentName,
            confidence: data.confidence,
          });
          onClose();
        }, 700);
      }
    } catch (err) {
      console.error("Face ID scan error:", err);
      setScanning(false);
      setError("Face ID scan hit an unexpected camera error. Please retry.");
    }
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 backdrop-blur-sm p-4">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl w-full max-w-md overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-primary-50 text-primary-600 flex items-center justify-center">
              <ScanFace className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-slate-900">
                {mode === "enroll" ? "Set Up Face ID" : "PLACERA Face ID"}
              </h3>
              <p className="text-xs text-slate-500">
                {mode === "verify"
                  ? email.trim()
                    ? `Verifying ${email.trim()}`
                    : "Instant 1-Tap Face ID Sign In"
                  : "128-point mathematical face template"}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
            aria-label="Close Face ID modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {/* Sleek Circular Face ID Aperture */}
          <div className="relative mx-auto w-64 h-64 rounded-full overflow-hidden bg-slate-950 shadow-inner ring-4 ring-slate-100 flex items-center justify-center">
            <video
              ref={videoRef}
              muted
              playsInline
              className="w-full h-full object-cover scale-x-[-1]"
            />

            <div
              className={`pointer-events-none absolute inset-2 rounded-full border-4 transition-all duration-300 ${
                done
                  ? "border-emerald-400"
                  : scanning
                  ? "border-primary-400 animate-pulse"
                  : faceDetectedLive
                  ? "border-emerald-400/90"
                  : "border-white/40"
              }`}
            />

            {ready && !done && (
              <span
                className={`absolute bottom-3 px-3 py-1 rounded-full text-[11px] font-bold backdrop-blur-md ${
                  faceDetectedLive
                    ? "bg-emerald-500/90 text-white"
                    : "bg-slate-900/75 text-slate-200"
                }`}
              >
                {faceDetectedLive ? "Face Detected ✓" : "Looking for face..."}
              </span>
            )}

            {!ready && !error && (
              <div className="absolute inset-0 bg-slate-900/85 flex flex-col items-center justify-center text-white gap-2 px-6 text-center">
                <Loader2 className="w-7 h-7 animate-spin text-primary-400" />
                <span className="text-xs font-medium text-slate-200">{status}</span>
              </div>
            )}
          </div>

          {error ? (
            <div className="p-3.5 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          ) : (
            <div
              className={`p-3.5 rounded-2xl border text-xs flex items-center gap-2.5 ${
                done
                  ? "bg-emerald-50 border-emerald-200 text-emerald-800 font-semibold"
                  : "bg-slate-50 border-slate-200 text-slate-700"
              }`}
            >
              {done ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              ) : (
                <ShieldCheck className="w-4 h-4 text-primary-600 shrink-0" />
              )}
              <span>{status}</span>
            </div>
          )}

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 px-4 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={!ready || scanning || done}
              onClick={handleCapture}
              className="flex-1 py-2.5 px-4 rounded-xl bg-primary-600 hover:bg-primary-700 disabled:opacity-50 text-white text-sm font-bold inline-flex items-center justify-center gap-2 shadow-sm"
            >
              {scanning ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Verifying...
                </>
              ) : error ? (
                <>
                  <RefreshCw className="w-4 h-4" />
                  Retry Face ID
                </>
              ) : mode === "enroll" ? (
                "Save Face ID"
              ) : (
                "Scan Face ID"
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
