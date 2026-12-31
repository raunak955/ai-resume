import { useState } from "react";

export default function ResumeUpload({ onFileSelect }) {
  const [dragging, setDragging] = useState(false);
  const [file, setFile] = useState(null);

  const handleFile = (selectedFile) => {
    if (!selectedFile) return;

    if (
      selectedFile.type !== "application/pdf" ||
      selectedFile.size > 5 * 1024 * 1024
    ) {
      alert("Sirf PDF file select karein (Max 5MB)");
      return;
    }

    setFile(selectedFile);
    onFileSelect(selectedFile);
  };

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDragging(false);
        handleFile(e.dataTransfer.files[0]);
      }}
      className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition ${
        dragging
          ? "border-indigo-600 bg-indigo-50"
          : "border-slate-300 hover:border-indigo-500"
      }`}
    >
      <label className="cursor-pointer block">
        <span className="text-4xl">📄</span>

        <p className="mt-3 font-semibold text-slate-700">
          {file
            ? file.name
            : "Drag & Drop your resume here"}
        </p>

        <p className="text-sm text-slate-500 mt-1">
          or click to upload (PDF, Max 5MB)
        </p>

        <input
          type="file"
          accept=".pdf,application/pdf"
          className="hidden"
          onChange={(e) => handleFile(e.target.files[0])}
        />
      </label>
    </div>
  );
}