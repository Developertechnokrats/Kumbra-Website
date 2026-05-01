import React, { useRef, useState, useEffect } from 'react';
import { Upload, Pencil, Type } from 'lucide-react';

interface SignaturePadProps {
  onSignatureChange: (signature: string, type: 'typed' | 'drawn' | 'uploaded') => void;
  value?: string;
  signatureType?: 'typed' | 'drawn' | 'uploaded';
}

export const SignaturePad: React.FC<SignaturePadProps> = ({
  onSignatureChange,
  value = '',
  signatureType = 'drawn'
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [mode, setMode] = useState<'typed' | 'drawn' | 'uploaded'>(signatureType);
  const [typedSignature, setTypedSignature] = useState(value);
  const [hasDrawn, setHasDrawn] = useState(false);

  useEffect(() => {
    if (mode === 'drawn' && canvasRef.current && !hasDrawn && value && signatureType === 'drawn') {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        const img = new Image();
        img.onload = () => {
          ctx.drawImage(img, 0, 0);
        };
        img.src = value;
      }
    }
  }, [mode, value, signatureType, hasDrawn]);

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    setIsDrawing(true);
    setHasDrawn(true);

    let x, y;
    if ('touches' in e) {
      x = e.touches[0].clientX - rect.left;
      y = e.touches[0].clientY - rect.top;
    } else {
      x = e.clientX - rect.left;
      y = e.clientY - rect.top;
    }

    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let x, y;
    if ('touches' in e) {
      e.preventDefault();
      x = e.touches[0].clientX - rect.left;
      y = e.touches[0].clientY - rect.top;
    } else {
      x = e.clientX - rect.left;
      y = e.clientY - rect.top;
    }

    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#000000';
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    if (isDrawing && canvasRef.current) {
      setIsDrawing(false);
      const signature = canvasRef.current.toDataURL('image/png');
      onSignatureChange(signature, 'drawn');
    }
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasDrawn(false);
    onSignatureChange('', 'drawn');
  };

  const handleTypedSignatureChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setTypedSignature(value);

    const canvas = document.createElement('canvas');
    canvas.width = 400;
    canvas.height = 100;
    const ctx = canvas.getContext('2d');

    if (ctx) {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.font = '36px "Brush Script MT", cursive';
      ctx.fillStyle = '#000000';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(value, canvas.width / 2, canvas.height / 2);

      const signature = canvas.toDataURL('image/png');
      onSignatureChange(signature, 'typed');
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      onSignatureChange(result, 'uploaded');
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2 border-b border-gray-200">
        <button
          type="button"
          onClick={() => setMode('drawn')}
          className={`flex items-center gap-2 px-4 py-2 font-medium transition-colors ${
            mode === 'drawn'
              ? 'text-blue-600 border-b-2 border-blue-600'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <Pencil className="w-4 h-4" />
          Draw
        </button>
        <button
          type="button"
          onClick={() => setMode('typed')}
          className={`flex items-center gap-2 px-4 py-2 font-medium transition-colors ${
            mode === 'typed'
              ? 'text-blue-600 border-b-2 border-blue-600'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <Type className="w-4 h-4" />
          Type
        </button>
        <button
          type="button"
          onClick={() => setMode('uploaded')}
          className={`flex items-center gap-2 px-4 py-2 font-medium transition-colors ${
            mode === 'uploaded'
              ? 'text-blue-600 border-b-2 border-blue-600'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <Upload className="w-4 h-4" />
          Upload
        </button>
      </div>

      {mode === 'drawn' && (
        <div className="space-y-2">
          <div className="relative border-2 border-gray-300 rounded-lg bg-white">
            <canvas
              ref={canvasRef}
              width={600}
              height={200}
              className="w-full cursor-crosshair touch-none"
              onMouseDown={startDrawing}
              onMouseMove={draw}
              onMouseUp={stopDrawing}
              onMouseLeave={stopDrawing}
              onTouchStart={startDrawing}
              onTouchMove={draw}
              onTouchEnd={stopDrawing}
            />
            <div className="absolute bottom-2 right-2 text-xs text-gray-400">
              Sign here with your mouse or finger
            </div>
          </div>
          <button
            type="button"
            onClick={clearCanvas}
            className="text-sm text-blue-600 hover:text-blue-700 font-medium"
          >
            Clear Signature
          </button>
        </div>
      )}

      {mode === 'typed' && (
        <div className="space-y-2">
          <input
            type="text"
            value={typedSignature}
            onChange={handleTypedSignatureChange}
            placeholder="Type your full name"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          {typedSignature && (
            <div className="border-2 border-gray-300 rounded-lg bg-white p-8 text-center">
              <div style={{ fontFamily: '"Brush Script MT", cursive', fontSize: '36px' }}>
                {typedSignature}
              </div>
            </div>
          )}
        </div>
      )}

      {mode === 'uploaded' && (
        <div className="space-y-2">
          <label className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors">
            <div className="flex flex-col items-center justify-center pt-5 pb-6">
              <Upload className="w-10 h-10 text-gray-400 mb-3" />
              <p className="mb-2 text-sm text-gray-600">
                <span className="font-semibold">Click to upload</span> your signature
              </p>
              <p className="text-xs text-gray-500">PNG, JPG or GIF (MAX. 2MB)</p>
            </div>
            <input
              type="file"
              className="hidden"
              accept="image/*"
              onChange={handleFileUpload}
            />
          </label>
        </div>
      )}
    </div>
  );
};
