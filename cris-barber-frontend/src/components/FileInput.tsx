import React, { useState, type ReactNode } from "react";
import "../styles/fileInput.css"
interface inputProps {
  label: string;
  multiple: boolean;
  accept:string
  onChange?: (files: File[]) => void;
}
export default function FileInput({
  label,
  multiple = false,
  accept,
  onChange,
}: inputProps) {
  const [files, setFiles] = useState<File[]>([]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(e.target.files ?? []);
    setFiles(selectedFiles);
    onChange?.(selectedFiles);
  };

  const getFileText = (): string => {
    if (files.length === 0) {
      return "escoja una foto";
    }
    if (files.length === 1) {
      return files[0].name;
    }
    return `${files.length} archivos seleccionados`;
  };
  return (
    <div className="input-container">
      <label htmlFor="input-picture" className="file-input-label">
        {label}
      </label>

      <label className="file-input-button">
        <span>{getFileText()}</span>
        <input
          id="input-picture"
          type="file"
          accept={accept}
          multiple={multiple}
          onChange={handleChange}
          hidden
        />
      </label>
    </div>
  );
}
