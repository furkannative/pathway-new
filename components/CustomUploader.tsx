'use client';

import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';

interface CustomUploaderProps {
  onFileUploadedAction: (fileUrl: string, fileName: string, fileContent?: string) => void;
}

export default function CustomUploader({ onFileUploadedAction }: CustomUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = async (file: File) => {
    // Check if file is a PDF or an image
    if (!file.type.includes('pdf') && 
        !file.type.includes('image/jpeg') && 
        !file.type.includes('image/png') && 
        !file.type.includes('image/gif')) {
      setErrorMessage('Please upload a PDF or image file (JPEG, PNG, GIF)');
      return;
    }

    setSelectedFile(file);
    setErrorMessage(null);
  };

  const extractTextFromFile = async (file: File): Promise<string> => {
    // For PDF files
    if (file.type.includes('pdf')) {
      try {
        // Read the file as text directly
        return await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = (e) => {
            if (e.target?.result) {
              // Try to extract text content
              const text = e.target.result.toString();
              resolve(text);
            } else {
              reject(new Error('Failed to read file content'));
            }
          };
          reader.onerror = reject;
          reader.readAsText(file);
        });
      } catch (error) {
        console.error('Error extracting text from PDF:', error);
        return `Resume for ${file.name}`;
      }
    }
    
    // For image files, we can't extract text directly
    // In a real app, you'd use OCR here
    return `Resume from image: ${file.name}`;
  };

  const uploadFile = async () => {
    if (!selectedFile) return;
    
    setIsUploading(true);
    setErrorMessage(null);

    try {
      // Create a temporary URL for the file
      const fileUrl = URL.createObjectURL(selectedFile);
      
      // Extract text content from the file
      const fileContent = await extractTextFromFile(selectedFile);
      
      // Call the callback with the file URL, name, and content
      onFileUploadedAction(fileUrl, selectedFile.name, fileContent);
      
    } catch (error) {
      console.error('Error uploading file:', error);
      setErrorMessage('Failed to upload file. Please try again.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleButtonClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  return (
    <div
      className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
        isDragging ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-gray-400'
      }`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <div className="flex flex-col items-center justify-center h-full">
        {selectedFile ? (
          <>
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                <polyline points="22 4 12 14.01 9 11.01"></polyline>
              </svg>
            </div>
            <p className="text-lg font-medium mb-1">File selected</p>
            <p className="text-sm text-gray-600 mb-4">{selectedFile.name}</p>
            <Button 
              onClick={uploadFile}
              disabled={isUploading}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              {isUploading ? 'Uploading...' : 'Upload File'}
            </Button>
          </>
        ) : (
          <>
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center text-gray-500 mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="17 8 12 3 7 8"></polyline>
                <line x1="12" y1="3" x2="12" y2="15"></line>
              </svg>
            </div>
            <p className="text-lg font-medium mb-1">Upload your resume</p>
            <p className="text-sm text-gray-600 mb-4">Drag and drop your file here, or click to browse</p>
            <Button 
              onClick={handleButtonClick}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              Browse Files
            </Button>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileInputChange}
              className="hidden"
              accept=".pdf,.jpg,.jpeg,.png,.gif"
            />
          </>
        )}
        
        {errorMessage && (
          <p className="text-red-500 mt-4">{errorMessage}</p>
        )}
      </div>
    </div>
  );
}
