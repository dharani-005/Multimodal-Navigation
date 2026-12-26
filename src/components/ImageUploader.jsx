import { useRef, useState } from 'react';
import { Upload, Camera, X, Loader2, Sparkles, AlertCircle } from 'lucide-react';

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_BYTES = 8 * 1024 * 1024; // 8 MB UI validation (Django validates actual bytes)

export default function ImageUploader({ onUpload, loading = false, onClose, compact = false }) {
  const inputRef = useRef(null);
  const [dragActive, setDragActive] = useState(false);
  const [preview, setPreview] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [validationError, setValidationError] = useState('');

  const handleFile = (file) => {
    setValidationError('');
    if (!file) return;
    if (!ALLOWED_TYPES.includes(file.type)) {
      setValidationError('Please upload a JPG, PNG, or WebP photo.');
      return;
    }
    if (file.size > MAX_BYTES) {
      setValidationError('Image must be 8 MB or smaller.');
      return;
    }
    setSelectedFile(file);
    const url = URL.createObjectURL(file);
    setPreview((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return url;
    });
  };

  const clearSelection = () => {
    if (preview) URL.revokeObjectURL(preview);
    setPreview(null);
    setSelectedFile(null);
    setValidationError('');
    if (inputRef.current) inputRef.current.value = '';
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer?.files?.[0];
    handleFile(file);
  };

  const submit = async () => {
    if (!selectedFile || loading) return;
    await onUpload?.(selectedFile);
  };

  return (
    <div className="rounded-2xl border border-[#17211E]/12 bg-[#FBF9F4] p-4 shadow-sm">
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#1F5A52]/12 text-[#1F5A52]">
            <Camera className="h-4 w-4" />
          </div>
          <div>
            <h3 className="font-sans text-sm font-semibold text-[#17211E]">Search by Photo</h3>
            <p className="text-[11px] text-[#52615B]">
              Landmark & label recognition via Django Cloud Vision API
            </p>
          </div>
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close photo search"
            className="rounded-full p-1 text-[#52615B] hover:bg-[#E6DFD1] hover:text-[#17211E] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={(e) => handleFile(e.target.files?.[0])}
      />

      {!preview ? (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragActive(true);
          }}
          onDragLeave={() => setDragActive(false)}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && inputRef.current?.click()}
          className={`flex flex-col items-center justify-center rounded-xl border-2 border-dashed ${
            compact ? 'py-6 px-4' : 'py-9 px-6'
          } text-center transition cursor-pointer ${
            dragActive
              ? 'border-[#1F5A52] bg-[#1F5A52]/8'
              : 'border-[#17211E]/18 bg-white hover:border-[#C25E2E]/50 hover:bg-[#F3EFE6]/50'
          }`}
        >
          <Upload className="h-6 w-6 text-[#C25E2E] mb-2" />
          <p className="text-sm font-semibold text-[#17211E]">
            Drop a landmark photo or click to browse
          </p>
          <p className="text-xs text-[#52615B] mt-1">JPG, PNG, or WebP · Max 8 MB</p>
        </div>
      ) : (
        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
          <div className="relative h-28 w-full sm:w-36 shrink-0 overflow-hidden rounded-xl border border-[#17211E]/12 bg-[#EAE4D9]">
            <img src={preview} alt="Selected upload preview" className="h-full w-full object-cover" />
            <button
              type="button"
              onClick={clearSelection}
              aria-label="Remove selected image"
              className="absolute top-1.5 right-1.5 rounded-full bg-[#17211E]/75 p-1 text-white hover:bg-[#C25E2E] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="flex-1 min-w-0 space-y-2">
            <div>
              <p className="text-sm font-semibold text-[#17211E] truncate">{selectedFile?.name}</p>
              <p className="text-xs text-[#52615B] tabular-nums">
                {((selectedFile?.size || 0) / 1024).toFixed(0)} KB · Ready to identify labels
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={submit}
                disabled={loading}
                className="inline-flex items-center gap-2 rounded-full bg-[#1F5A52] px-4 py-2 text-xs font-semibold text-white hover:bg-[#17211E] transition disabled:opacity-60 cursor-pointer"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    Identifying...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-3.5 w-3.5" />
                    Match places
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                disabled={loading}
                className="rounded-full border border-[#17211E]/15 bg-white px-3.5 py-2 text-xs font-semibold text-[#17211E] hover:bg-[#F3EFE6] cursor-pointer"
              >
                Change
              </button>
            </div>
          </div>
        </div>
      )}

      {validationError && (
        <p className="mt-2.5 flex items-center gap-1.5 text-xs font-medium text-[#C25E2E]">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
          {validationError}
        </p>
      )}
    </div>
  );
}
