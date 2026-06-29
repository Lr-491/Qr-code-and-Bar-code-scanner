import Scanner from "../components/Scanner";

function MobilePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-blue-600 text-white p-4 text-center shadow">
        <h1 className="text-xl font-bold">QR & Barcode Scanner</h1>
      </header>
      <main className="p-4">
        <Scanner />
      </main>
    </div>
  );
}

export default MobilePage;