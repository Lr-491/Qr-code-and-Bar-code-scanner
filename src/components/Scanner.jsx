import { useEffect, useRef, useState } from "react";
import { Html5Qrcode } from "html5-qrcode";
import socket from "../socket/socket";

function Scanner() {
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const scannerRef = useRef(null);
  const fileInputRef = useRef(null);

  // ── Scan via caméra ──────────────────────────────────────────
  const startCamera = async () => {
    setError(null);
    setResult(null);
    const html5Qrcode = new Html5Qrcode("reader");
    scannerRef.current = html5Qrcode;

    try {
      await html5Qrcode.start(
        { facingMode: "environment" }, // caméra arrière sur mobile
        { fps: 10, qrbox: { width: 250, height: 250 } },
        (decodedText, decodedResult) => {
          handleScanSuccess(decodedText, decodedResult);
          stopCamera();
        },
        () => {} // erreurs de scan ignorées silencieusement
      );
      setScanning(true);
    } catch (err) {
      setError("Impossible d'accéder à la caméra.");
    }
  };

  const stopCamera = async () => {
    if (scannerRef.current) {
      await scannerRef.current.stop();
      scannerRef.current = null;
    }
    setScanning(false);
  };

  // ── Scan via image uploadée ───────────────────────────────────
  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setError(null);
    setResult(null);

    const html5Qrcode = new Html5Qrcode("reader");
    try {
      const result = await html5Qrcode.scanFile(file, true);
      handleScanSuccess(result, null);
    } catch (err) {
      setError("Aucun code détecté dans cette image.");
    }
  };

  // ── Résultat du scan ─────────────────────────────────────────
  const handleScanSuccess = (decodedText, decodedResult) => {
    const scanData = {
      value: decodedText,
      type: decodedResult?.result?.format?.formatName || "QR Code",
      timestamp: new Date().toISOString(),
    };

    setResult(scanData);

    // Envoi au dashboard via WebSocket
    socket.emit("new_scan", scanData);

    // Son de confirmation
    const audio = new Audio("https://www.soundjay.com/buttons/beep-01a.mp3");
    audio.play().catch(() => {});
  };

  // Nettoyage si on quitte la page
  useEffect(() => {
    return () => {
      if (scannerRef.current) stopCamera();
    };
  }, []);

  return (
    <div className="flex flex-col items-center gap-6 p-4">

      {/* Zone de scan */}
      <div id="reader" className="w-full max-w-sm rounded-xl overflow-hidden border border-gray-200 shadow" />

      {/* Boutons */}
      <div className="flex gap-3 w-full max-w-sm">
        {!scanning ? (
          <button
            onClick={startCamera}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition"
          >
            📷 Scanner avec la caméra
          </button>
        ) : (
          <button
            onClick={stopCamera}
            className="flex-1 bg-red-500 hover:bg-red-600 text-white font-semibold py-3 rounded-xl transition"
          >
            ⏹ Arrêter
          </button>
        )}

        <button
          onClick={() => fileInputRef.current.click()}
          className="flex-1 bg-gray-700 hover:bg-gray-800 text-white font-semibold py-3 rounded-xl transition"
        >
          🖼️ Importer une image
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileUpload}
        />
      </div>

      {/* Résultat */}
      {result && (
        <div className="w-full max-w-sm bg-green-50 border border-green-300 rounded-xl p-4">
          <p className="text-xs text-green-600 font-semibold uppercase mb-1">✅ Scan réussi</p>
          <p className="text-sm text-gray-500 mb-1">Type : <span className="font-medium text-gray-700">{result.type}</span></p>
          <p className="text-sm text-gray-500 mb-3">Valeur :</p>
          <p className="text-base font-bold text-gray-800 break-all">{result.value}</p>
          <button
            onClick={() => navigator.clipboard.writeText(result.value)}
            className="mt-3 text-sm text-blue-600 hover:underline"
          >
            📋 Copier
          </button>
        </div>
      )}

      {/* Erreur */}
      {error && (
        <div className="w-full max-w-sm bg-red-50 border border-red-300 rounded-xl p-4">
          <p className="text-sm text-red-600">⚠️ {error}</p>
        </div>
      )}
    </div>
  );
}

export default Scanner;
