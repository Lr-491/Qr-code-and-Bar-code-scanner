import { useEffect, useState } from "react";
import socket from "../socket/socket";
import ScanHistory from "../components/ScanHistory";
import ExportButton from "../components/ExportButton";

function DashboardPage() {
  const [scans, setScans] = useState([]);
  const [connected, setConnected] = useState(false);
  const [lastScan, setLastScan] = useState(null);

  useEffect(() => {
    // Statut de connexion
    socket.on("connect", () => setConnected(true));
    socket.on("disconnect", () => setConnected(false));

    // Réception d'un nouveau scan depuis le mobile
    socket.on("scan_received", (data) => {
      setLastScan(data);
      setScans((prev) => [data, ...prev]);
    });

    return () => {
      socket.off("connect");
      socket.off("disconnect");
      socket.off("scan_received");
    };
  }, []);

  const clearHistory = () => {
    setScans([]);
    setLastScan(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Header */}
      <header className="bg-gray-900 text-white px-6 py-4 flex justify-between items-center shadow">
        <h1 className="text-xl font-bold">QR & Barcode Dashboard</h1>
        <div className="flex items-center gap-2">
          <span className={`w-2.5 h-2.5 rounded-full ${connected ? "bg-green-400" : "bg-red-400"}`} />
          <span className="text-sm text-gray-300">
            {connected ? "Connecté" : "Déconnecté"}
          </span>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-6 flex flex-col gap-6">

        {/* Dernier scan */}
        {lastScan && (
          <div className="bg-blue-600 text-white rounded-2xl p-6 shadow-lg">
            <p className="text-xs font-semibold uppercase tracking-wider mb-1 opacity-75">
              Dernier scan reçu
            </p>
            <p className="text-2xl font-bold break-all mb-2">{lastScan.value}</p>
            <div className="flex justify-between items-center">
              <span className="text-sm opacity-75">Type : {lastScan.type}</span>
              <span className="text-sm opacity-75">
                {new Date(lastScan.timestamp).toLocaleString("fr-FR")}
              </span>
            </div>
          </div>
        )}

        {/* Stats + Export */}
        <div className="flex justify-between items-center">
          <div className="flex gap-4">
            <div className="bg-white rounded-xl p-4 shadow-sm text-center min-w-24">
              <p className="text-3xl font-bold text-blue-600">{scans.length}</p>
              <p className="text-xs text-gray-500 mt-1">Total scans</p>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm text-center min-w-24">
              <p className="text-3xl font-bold text-green-600">
                {new Set(scans.map((s) => s.type)).size}
              </p>
              <p className="text-xs text-gray-500 mt-1">Types différents</p>
            </div>
          </div>
          <ExportButton scans={scans} />
        </div>

        {/* Historique */}
        <div className="bg-gray-100 rounded-2xl p-4">
          <h2 className="text-lg font-bold text-gray-700 mb-4">Historique des scans</h2>
          <ScanHistory scans={scans} onClear={clearHistory} />
        </div>

      </main>
    </div>
  );
}

export default DashboardPage;