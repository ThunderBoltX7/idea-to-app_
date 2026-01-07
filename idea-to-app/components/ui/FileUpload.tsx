import React, { useState, useRef, ChangeEvent, DragEvent } from 'react';
import { FileUploadProps } from '../../types';

const FileUpload: React.FC<FileUploadProps> = ({
  onFileChange,
  maxSizeMB = 5,
  acceptedFileTypes = [],
  label,
  error,
  className = '',
}) => {
  const [file, setFile] = useState<File | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (selectedFile: File | null) => {
    if (!selectedFile) {
      setFile(null);
      onFileChange(null);
      return;
    }

    // Validate file size
    if (selectedFile.size > maxSizeMB * 1024 * 1024) {
      alert(`File size exceeds ${maxSizeMB}MB limit.`);
      setFile(null);
      onFileChange(null);
      return;
    }

    // Validate file type
    if (acceptedFileTypes.length > 0) {
      const fileType = selectedFile.type || selectedFile.name.split('.').pop()?.toLowerCase();
      const isValidType = acceptedFileTypes.some(type => {
        if (type.endsWith('/*')) { // Wildcard like 'image/*'
          return fileType?.startsWith(type.slice(0, -1));
        }
        return fileType === type || `.${fileType}` === type;
      });

      if (!isValidType) {
        alert(`File type not accepted. Accepted types: ${acceptedFileTypes.join(', ')}`);
        setFile(null);
        onFileChange(null);
        return;
      }
    }

    setFile(selectedFile);
    onFileChange(selectedFile);
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFileSelect(e.target.files[0]);
    }
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  };

  const handleDrag = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const onButtonClick = () => {
    inputRef.current?.click();
  };

  return (
    <div className={`mb-4 ${className}`}>
      {label && (
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          {label}
        </label>
      )}
      <div
        className={`border-2 border-dashed rounded-md p-6 text-center
          ${dragActive ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20' : 'border-gray-300 dark:border-gray-600'}
          ${error ? 'border-red-500' : ''}
          bg-white dark:bg-gray-700 transition-colors duration-200`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input
          ref={inputRef}
          type="file"
          className="hidden"
          onChange={handleChange}
          accept={acceptedFileTypes.join(',')}
        />
        {file ? (
          <div className="flex flex-col items-center">
            <p className="text-gray-800 dark:text-gray-200 text-sm mb-2">
              Selected file: <span className="font-semibold">{file.name}</span> ({(file.size / 1024 / 1024).toFixed(2)} MB)
            </p>
            <button
              type="button"
              onClick={() => handleFileSelect(null)}
              className="text-red-600 hover:text-red-800 text-sm mt-1"
            >
              Remove file
            </button>
          </div>
        ) : (
          <label htmlFor="file-upload" className="block text-sm text-gray-600 dark:text-gray-400 cursor-pointer">
            <span className="font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-500" onClick={onButtonClick}>Click to upload</span> or drag and drop
            <br />
            <span className="text-xs">Max {maxSizeMB}MB, {acceptedFileTypes.length > 0 ? acceptedFileTypes.join(', ') : 'any type'}</span>
          </label>
        )}
      </div>
      {error && <p className="mt-1 text-sm text-red-600 dark:text-red-400">{error}</p>}
    </div>
  );
};

export default FileUpload;