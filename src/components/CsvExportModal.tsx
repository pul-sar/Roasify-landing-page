import React, { useState, useEffect, useRef } from 'react';
import { Copy, Check, Download, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

interface CsvExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  csvContent: string;
  fileName: string;
}

export const CsvExportModal: React.FC<CsvExportModalProps> = ({
  isOpen,
  onClose,
  csvContent,
  fileName
}) => {
  const [copied, setCopied] = useState(false);
  const textAreaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(csvContent);
      } else if (textAreaRef.current) {
        textAreaRef.current.select();
        document.execCommand('copy');
      }
      setCopied(true);
      toast.success('CSV data copied to clipboard!');
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast.error('Failed to copy CSV data.');
    }
  };

  const handleDownload = () => {
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    toast.success('Download started!');
  };

  const handleOpenInTab = () => {
    const blob = new Blob([csvContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    window.open(url, '_blank');
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div 
        className="w-full max-w-3xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col max-h-[90vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-6 border-b border-slate-200 dark:border-slate-800">
          <div>
            <h2 className="text-lg font-bold text-slate-800 dark:text-white">Export CSV Data</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Copy the data below or open it in a new tab to save it manually.
            </p>
          </div>
          <Button variant="outline" size="sm" onClick={onClose} className="rounded-lg">
            <X className="w-4 h-4" />
          </Button>
        </div>
        
        <div className="flex-1 overflow-auto p-6 bg-slate-50 dark:bg-slate-950/50">
          <textarea
            ref={textAreaRef}
            readOnly
            value={csvContent}
            className="w-full h-full min-h-[40vh] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 font-mono text-xs text-slate-700 dark:text-slate-300 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="flex items-center justify-end gap-3 p-4 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          <Button variant="outline" onClick={handleOpenInTab} className="rounded-lg">
            Open in Tab
          </Button>
          <Button onClick={handleDownload} className="bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg">
            <Download className="w-4 h-4 mr-2" /> Download
          </Button>
          <Button onClick={handleCopy} className="bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg">
            {copied ? <Check className="w-4 h-4 mr-2" /> : <Copy className="w-4 h-4 mr-2" />} 
            {copied ? 'Copied!' : 'Copy'}
          </Button>
        </div>
      </div>
    </div>
  );
};
