import { useRef, useState } from 'react';
import { UploadIcon, FileIcon, TrashIcon, CheckIcon, KBIcon } from '../Icons';

const ACCEPTED_TYPES = '.pdf,.txt,.docx,.doc,.csv,.md';

const UploadedFileRow = ({ file, onDelete }) => (
  <div className="flex items-center gap-2 bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg px-2.5 py-2 mb-1.5 group">
    <CheckIcon />
    <FileIcon type={file.name.split('.').pop()} />
    <span className="flex-1 text-xs text-[#ececec] truncate">{file.name}</span>
    <span className="text-[10px] text-[#6e6e6e] mr-1">{(file.size / 1024).toFixed(0)}KB</span>
    <button
      onClick={() => onDelete(file.id)}
      className="text-[#6e6e6e] hover:text-red-500 transition-colors flex items-center opacity-0 group-hover:opacity-100"
    >
      <TrashIcon />
    </button>
  </div>
);

const UploadProgress = ({ file }) => (
  <div className="bg-[#1a1a1a] rounded-lg px-3 py-2.5 mb-2">
    <div className="flex items-center gap-2 mb-1.5">
      <FileIcon type={file.name.split('.').pop()} />
      <span className="flex-1 text-xs text-[#ececec] truncate">{file.name}</span>
      <span className="text-[11px] text-[#8e8ea0]">{file.progress}%</span>
    </div>
    <div className="h-0.5 bg-[#2f2f2f] rounded-full overflow-hidden">
      <div
        className="h-full bg-[#10a37f] rounded-full transition-all duration-300"
        style={{ width: `${file.progress}%` }}
      />
    </div>
  </div>
);

const FileUploadPanel = ({ uploadedFiles, onUpload, onDelete }) => {
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(null);
  const fileInputRef = useRef(null);

  const processFile = async (file) => {
    setUploading({ name: file.name, size: file.size, progress: 0 });

    // ── Replace this block with your real FastAPI call ──────────────────────
    // const formData = new FormData();
    // formData.append('file', file);
    // const res = await fetch('http://localhost:8000/upload', {
    //   method: 'POST',
    //   body: formData,
    // });
    // const data = await res.json(); // handle response as needed
    // ────────────────────────────────────────────────────────────────────────

    // Simulated progress
    for (let p = 0; p <= 100; p += 10) {
      await new Promise((r) => setTimeout(r, 70));
      setUploading((u) => ({ ...u, progress: p }));
    }

    onUpload({ name: file.name, size: file.size, type: file.type, id: Date.now() });
    setUploading(null);
  };

  const handleFiles = (files) => {
    if (files[0]) processFile(files[0]);
  };

  return (
    <div className="px-3 pb-3">
      {/* Drop zone */}
      <div
        onClick={() => fileInputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => { e.preventDefault(); setDragging(false); handleFiles(e.dataTransfer.files); }}
        className={`border-[1.5px] border-dashed rounded-xl p-5 text-center cursor-pointer transition-all duration-200 mb-3
          ${dragging
            ? 'border-[#10a37f] bg-[rgba(16,163,127,0.06)]'
            : 'border-[#3f3f3f] hover:border-[#555] hover:bg-[rgba(255,255,255,0.02)]'
          }`}
      >
        <div className="flex justify-center mb-1.5 text-[#10a37f]">
          <UploadIcon />
        </div>
        <p className="text-[13px] text-[#ececec] mb-0.5">Upload document</p>
        <p className="text-[11px] text-[#8e8ea0]">PDF, TXT, DOCX, CSV, MD</p>
        <input
          ref={fileInputRef}
          type="file"
          accept={ACCEPTED_TYPES}
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />
      </div>

      {/* In-progress */}
      {uploading && <UploadProgress file={uploading} />}

      {/* Uploaded files list */}
      {uploadedFiles.map((f) => (
        <UploadedFileRow key={f.id} file={f} onDelete={onDelete} />
      ))}

      {!uploading && uploadedFiles.length === 0 && (
        <p className="text-xs text-[#4a4a4a] text-center py-2">No documents uploaded yet</p>
      )}
    </div>
  );
};

export default FileUploadPanel;
