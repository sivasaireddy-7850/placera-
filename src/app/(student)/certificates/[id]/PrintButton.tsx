"use client";

export default function PrintButton() {
  return (
    <button 
      onClick={() => window.print()} 
      className="bg-primary-600 text-white px-6 py-2 rounded-md hover:bg-primary-700 shadow-sm"
    >
      Print / Download PDF
    </button>
  );
}
