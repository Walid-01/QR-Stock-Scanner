import React, { useEffect, useRef, useState } from "react";
import { Html5Qrcode, Html5QrcodeSupportedFormats } from "html5-qrcode";
import { Camera, QrCode, X } from "lucide-react";

export default function ScanPanel({ onScan }) {
  const scannerRef = useRef(null);
  const [isScanning, setIsScanning] = useState(false);
  const [lastResult, setLastResult] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    return () => {
      stopScanner();
    };
  }, []);

  const stopScanner = async () => {
    try {
      const scanner = scannerRef.current;
      if (!scanner) return;

      if (scanner.isScanning) {
        await scanner.stop();
      }

      await scanner.clear();
    } catch (err) {
      console.error("Stop scanner error:", err);
    } finally {
      scannerRef.current = null;
      setIsScanning(false);
    }
  };

  const startScanner = async () => {
    try {
      setError("");
      setLastResult("");

      const devices = await Html5Qrcode.getCameras();
      console.log("Detected cameras:", devices);

      if (!devices || devices.length === 0) {
        setError("No camera found.");
        return;
      }

      const preferredCamera =
        devices.find((d) =>
          /truevision|front|integrated|user/i.test(d.label || "")
        ) || devices[0];

      const scanner = new Html5Qrcode("reader", {
        formatsToSupport: [Html5QrcodeSupportedFormats.QR_CODE],
        verbose: false,
      });

      scannerRef.current = scanner;
      setIsScanning(true);

      await scanner.start(
        preferredCamera.id,
        {
          fps: 8,
          qrbox: { width: 220, height: 220 },
          aspectRatio: 1.777,
          disableFlip: false,
        },
        async (decodedText) => {
          setLastResult(decodedText);

          if (onScan) {
            onScan(decodedText);
          }

          await stopScanner();
        },
        () => {
          /* ignore frame decode errors */
        }
      );
    } catch (err) {
      console.error("Scanner start error:", err);
      setError(err?.message || "Unable to start camera.");
      await stopScanner();
    }
  };

  return (
    <section className="qr-card">
      <h3 className="qr-section-title">Scan QR Code</h3>

      <div className="qr-scan-box qr-scan-box-live">
        <div className={`qr-scan-placeholder ${isScanning ? "hidden" : ""}`}>
          <div className="qr-camera-icon">
            <Camera size={42} strokeWidth={2.2} />
          </div>

          <p>Ready to scan</p>

          <button type="button" className="qr-scan-btn" onClick={startScanner}>
            <QrCode size={14} />
            <span>Start Scanning</span>
          </button>

          {lastResult ? (
            <div className="qr-result-box">
              <strong>Last QR:</strong>
              <span>{lastResult}</span>
            </div>
          ) : null}

          {error ? <div className="qr-error-box">{error}</div> : null}
        </div>

        <div className={`qr-reader-wrapper ${!isScanning ? "hidden" : ""}`}>
          <div id="reader" className="qr-reader-box" />

          <button type="button" className="qr-stop-btn" onClick={stopScanner}>
            <X size={14} />
            <span>Stop</span>
          </button>
        </div>
      </div>
    </section>
  );
}