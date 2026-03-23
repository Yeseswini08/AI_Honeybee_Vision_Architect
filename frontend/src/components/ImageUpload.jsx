import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, X, ArrowLeft, Image as ImageIcon } from 'lucide-react';

const ImageUpload = ({ onImageUploaded, onBack }) => {
  const [preview, setPreview] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = (file) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => setPreview(e.target.result);
      reader.readAsDataURL(file);
    }
  };

  const onDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    handleFile(e.dataTransfer.files[0]);
  };

  return (
    <div className="min-h-screen flex flex-col items-center py-20 px-6">
      <div className="max-w-4xl w-full mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="panel"
        >
          <div className="flex items-center gap-4 mb-10">
            <button 
              onClick={onBack}
              className="p-2 rounded-full hover:bg-galaxy-800 transition-colors"
            >
              <ArrowLeft size={24} className="text-galaxy-400" />
            </button>
            <h2 className="text-2xl font-bold dark:text-white">Upload Specimen</h2>
          </div>

          {!preview ? (
            <div 
              className={`upload-container ${isDragging ? 'bg-galaxy-800/40 border-galaxy-500' : ''}`}
              onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={onDrop}
              onClick={() => document.getElementById('file-upload').click()}
            >
              <input 
                id="file-upload"
                type="file" 
                className="hidden" 
                accept="image/*"
                onChange={(e) => handleFile(e.target.files[0])}
              />
              <div className="upload-content">
                <Upload size={64} strokeWidth={1} className="mx-auto text-galaxy-400" />
                <p className="text-white font-medium">Drop your floral specimen here</p>
                <span className="text-sm text-galaxy-400">or click to browse your library</span>
              </div>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative w-full aspect-video rounded-xl overflow-hidden shadow-2xl"
            >
              <img src={preview} alt="Preview" className="w-full h-full object-cover" />
              <button 
                onClick={() => setPreview(null)}
                className="absolute top-4 right-4 p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors"
              >
                <X size={20} />
              </button>
            </motion.div>
          )}

          {preview && (
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              onClick={() => onImageUploaded(preview)}
              className="btn-secondary w-full mt-8 flex items-center justify-center gap-2 text-lg"
            >
              Process Image <ImageIcon size={20} />
            </motion.button>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default ImageUpload;
