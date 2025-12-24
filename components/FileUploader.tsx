
import React, { useState } from 'react';
import { FileData } from '../types';

interface FileUploaderProps {
  onFilesSelected: (files: FileData[]) => void;
  isProcessing: boolean;
}

const FileUploader: React.FC<FileUploaderProps> = ({ onFilesSelected, isProcessing }) => {
  const [selectedFiles, setSelectedFiles] = useState<FileData[]>([]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []) as File[];
    if (files.length === 0) return;

    const fileDataPromises = files.map(file => {
      return new Promise<FileData>((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          const result = reader.result as string;
          const base64 = result.split(',')[1];
          resolve({
            base64,
            mimeType: file.type,
            fileName: file.name
          });
        };
        reader.readAsDataURL(file);
      });
    });

    const results = await Promise.all(fileDataPromises);
    setSelectedFiles(prev => [...prev, ...results]);
  };

  const removeFile = (index: number) => {
    setSelectedFiles(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="w-full max-w-5xl text-left animate-fadeIn px-4">
      <div className="mb-8 text-center lg:text-left">
        <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white mb-3">
          Upload Bank Statements
        </h1>
        <p className="text-slate-600 dark:text-slate-400 text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium">
          Supports PDF, JPEG, and PNG. Extracts every transaction with high-fidelity OCR.
        </p>
      </div>

      <div className="bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden shadow-xl">
        <div className="p-10 border-b border-slate-100 dark:border-slate-800 bg-slate-50/30 dark:bg-slate-900/50">
          {/* 
            NATIVE MOBILE SUPPORT: 
            The standard <input type="file"> triggers the OS-level file manager (iCloud, Google Drive, Files) 
            automatically on iOS and Android. 
          */}
          <input
            type="file"
            id="fileInput"
            multiple
            accept="image/*,application/pdf"
            onChange={handleFileChange}
            className="hidden"
            disabled={isProcessing}
          />
          <label
            htmlFor="fileInput"
            className="flex flex-col items-center justify-center cursor-pointer py-12 group transition-all"
          >
            <div className="w-20 h-20 bg-white dark:bg-indigo-600 rounded-3xl flex items-center justify-center mb-6 shadow-xl border border-slate-100 dark:border-indigo-500 group-hover:scale-110 transition-transform">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-indigo-600 dark:text-white"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
            </div>
            <p className="text-slate-900 dark:text-white font-black text-xl">Select Documents</p>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-2 font-medium">Browse files from Google Drive, iCloud, or local storage</p>
          </label>
        </div>

        {selectedFiles.length > 0 && (
          <div className="p-8">
            <div className="flex items-center justify-between mb-6">
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Processing Queue ({selectedFiles.length} items)</span>
              <button onClick={() => setSelectedFiles([])} className="text-[10px] font-black text-rose-500 uppercase tracking-widest hover:underline">Clear all</button>
            </div>
            
            <div className="space-y-3 mb-10 max-h-60 overflow-y-auto pr-2">
              {selectedFiles.map((file, idx) => (
                <div key={idx} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700">
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-700 rounded-xl">
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-500"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
                    </div>
                    <div>
                       <p className="text-sm font-black text-slate-900 dark:text-white truncate max-w-[200px] sm:max-w-[400px]">{file.fileName}</p>
                       <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{file.mimeType.split('/')[1]} Document</span>
                    </div>
                  </div>
                  <button onClick={() => removeFile(idx)} className="p-2 text-slate-400 hover:text-rose-500 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6L6 18M6 6l12 12"/></svg>
                  </button>
                </div>
              ))}
            </div>

            <button
              onClick={() => onFilesSelected(selectedFiles)}
              disabled={isProcessing}
              className={`w-full py-5 rounded-2xl font-black text-sm uppercase tracking-[0.2em] transition-all shadow-xl ${
                isProcessing 
                  ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-not-allowed' 
                  : 'bg-indigo-600 text-white hover:bg-indigo-500 active:scale-[0.98]'
              }`}
            >
              {isProcessing ? 'Analyzing Data...' : 'Begin Extraction'}
            </button>
          </div>
        )}
      </div>

      <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-6 opacity-60">
        <div className="flex gap-8">
          <div className="flex items-center gap-3 text-[10px] text-slate-500 font-black uppercase tracking-widest">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
            SSL SECURED
          </div>
          <div className="flex items-center gap-3 text-[10px] text-slate-500 font-black uppercase tracking-widest">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
            AUTO-PURGE
          </div>
        </div>
        <span className="text-[10px] text-slate-400 font-black uppercase tracking-[0.3em]">Enterprise Ready</span>
      </div>
    </div>
  );
};

export default FileUploader;
