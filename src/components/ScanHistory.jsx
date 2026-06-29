function ScanHistory({ scans, onClear }) {
  if (scans.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-gray-400">
        <p className="text-5xl mb-4">📭</p>
        <p className="text-lg font-medium">Aucun scan pour le moment</p>
        <p className="text-sm mt-1">Lance un scan depuis ton mobile !</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex justify-between items-center mb-2">
        <p className="text-sm text-gray-500">{scans.length} scan(s) au total</p>
        <button
          onClick={onClear}
          className="text-sm text-red-500 hover:underline"
        >
          🗑️ Vider l'historique
        </button>
      </div>

      {scans.map((scan, index) => (
        <div
          key={index}
          className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md transition"
        >
          <div className="flex justify-between items-start mb-2">
            <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-1 rounded-full">
              {scan.type}
            </span>
            <span className="text-xs text-gray-400">
              {new Date(scan.timestamp).toLocaleString("fr-FR")}
            </span>
          </div>
          <p className="text-gray-800 font-medium break-all">{scan.value}</p>
          <button
            onClick={() => navigator.clipboard.writeText(scan.value)}
            className="mt-2 text-xs text-blue-500 hover:underline"
          >
            📋 Copier
          </button>
        </div>
      ))}
    </div>
  );
}

export default ScanHistory;
