import React, { useRef, useState } from 'react';
import { Upload, X, FileText, Image, File as FileIcon } from 'lucide-react';
import GlassCard from '../GlassCard';

function formatSize(bytes) {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
}

function getFileIcon(type) {
  if (type && type.startsWith('image/')) return Image;
  if (type && type.includes('pdf')) return FileText;
  return FileIcon;
}

export default function FileUploadZone({ files = [], onFilesChange }) {
  const inputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFiles = (fileList) => {
    const newFiles = [];
    const promises = Array.from(fileList).map(file => {
      return new Promise((resolve) => {
        // Limit to 5MB per file
        if (file.size > 5 * 1024 * 1024) {
          alert(`"${file.name}" ist zu groß (max. 5 MB).`);
          resolve();
          return;
        }
        const reader = new FileReader();
        reader.onload = () => {
          newFiles.push({
            id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
            name: file.name,
            type: file.type,
            size: file.size,
            data: reader.result,
            uploadedAt: new Date().toISOString(),
          });
          resolve();
        };
        reader.readAsDataURL(file);
      });
    });

    Promise.all(promises).then(() => {
      if (newFiles.length > 0) {
        onFilesChange([...files, ...newFiles]);
      }
    });
  };

  const removeFile = (id) => {
    onFilesChange(files.filter(f => f.id !== id));
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files.length > 0) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  return (
    <div>
      {/* Drop zone */}
      <div
        onClick={() => inputRef.current?.click()}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        className={`relative border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all duration-300
          ${isDragging 
            ? 'border-violet-400 bg-violet-500/10 scale-[1.01]' 
            : 'border-white/40 dark:border-white/10 hover:border-violet-400/50 hover:bg-violet-500/5'
          }
        `}
      >
        <input
          ref={inputRef}
          type="file"
          multiple
          accept=".pdf,.png,.jpg,.jpeg,.gif,.doc,.docx,.txt,.md"
          onChange={(e) => handleFiles(e.target.files)}
          className="hidden"
        />
        <Upload size={28} className={`mx-auto mb-2 transition-colors duration-300 ${isDragging ? 'text-violet-500' : 'text-dynamic-muted'}`} />
        <p className="text-sm text-dynamic-muted font-medium">
          Dateien hierher ziehen oder <span className="text-violet-500 font-semibold">durchsuchen</span>
        </p>
        <p className="text-[11px] text-dynamic-muted mt-1">PDF, Bilder, Word, Text (max. 5 MB)</p>
      </div>

      {/* File list */}
      {files.length > 0 && (
        <div className="mt-3 space-y-2">
          {files.map(file => {
            const Icon = getFileIcon(file.type);
            return (
              <div
                key={file.id}
                className="flex items-center gap-3 p-2.5 rounded-xl bg-white/30 dark:bg-white/5 border border-white/40 dark:border-white/10 group transition-all duration-200"
              >
                <div className="w-9 h-9 rounded-lg bg-violet-500/10 flex items-center justify-center flex-shrink-0">
                  <Icon size={16} className="text-violet-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-dynamic-bold truncate">{file.name}</p>
                  <p className="text-[11px] text-dynamic-muted">{formatSize(file.size)}</p>
                </div>
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); removeFile(file.id); }}
                  className="flex-shrink-0 opacity-0 group-hover:opacity-100 p-1.5 rounded-lg hover:bg-red-500/10 text-red-400 hover:text-red-500 transition-all duration-200"
                >
                  <X size={14} />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
