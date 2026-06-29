import * as XLSX from "xlsx";

function ExportButton({ scans }) {
  const handleExport = () => {
    if (scans.length === 0) {
      alert("Aucun scan à exporter !");
      return;
    }

    const data = scans.map((scan, index) => ({
      "#": index + 1,
      Type: scan.type,
      Valeur: scan.value,
      "Date & Heure": new Date(scan.timestamp).toLocaleString("fr-FR"),
    }));

    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Scans");

    XLSX.writeFile(workbook, `scans_${Date.now()}.xlsx`);
  };

  return (
    <button
      onClick={handleExport}
      className="bg-green-600 hover:bg-green-700 text-white font-semibold px-5 py-2.5 rounded-xl transition flex items-center gap-2"
    >
      📊 Exporter en Excel
    </button>
  );
}

export default ExportButton;
