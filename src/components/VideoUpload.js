'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

const videoMetadataOptions = {
  software: ['Adobe Premiere Pro', 'Final Cut Pro', 'DaVinci Resolve', 'Adobe After Effects', 'Canva', 'CapCut', 'Other'],
  camera: ['iPhone', 'Android', 'DSLR Camera', 'Mirrorless Camera', 'Action Camera', 'Webcam', 'Other'],
  editedOnly: ['Yes', 'No']
};

export default function VideoUpload({ videos, onUpdate }) {
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    const files = Array.from(e.dataTransfer.files);
    handleFiles(files);
  };

  const handleFileInput = (e) => {
    const files = Array.from(e.target.files);
    handleFiles(files);
  };

  const handleFiles = (files) => {
    const videoFiles = files.filter(file => file.type.startsWith('video/'));
    
    videoFiles.forEach(file => {
      const reader = new FileReader();
      reader.onload = (event) => {
        const newVideo = {
          id: Date.now() + Math.random(),
          file: file,
          url: event.target.result,
          name: file.name,
          metadata: {
            software: '',
            camera: '',
            editedOnly: ''
          }
        };
        onUpdate([...videos, newVideo]);
      };
      reader.readAsDataURL(file);
    });
  };

  const updateVideoMetadata = (videoId, field, value) => {
    const updatedVideos = videos.map(video => 
      video.id === videoId 
        ? { ...video, metadata: { ...video.metadata, [field]: value } }
        : video
    );
    onUpdate(updatedVideos);
  };

  const removeVideo = (videoId) => {
    const updatedVideos = videos.filter(video => video.id !== videoId);
    onUpdate(updatedVideos);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.1 }}
      className="space-y-6"
    >
      <div>
        <label className="block text-sm font-medium mb-2">Short-form Videos</label>
        <p className="text-sm text-muted-foreground mb-4">Upload your best short-form content (TikTok, Instagram Reels, YouTube Shorts)</p>
        
        {/* Upload Area */}
        <div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
            dragActive ? 'border-primary bg-primary/5' : 'border-muted-foreground/25 hover:border-primary/50'
          }`}
        >
          <div className="flex flex-col items-center space-y-4">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
            </div>
            <div>
              <p className="text-lg font-medium">Drop videos here or click to upload</p>
              <p className="text-sm text-muted-foreground">Supports MP4, MOV, AVI files</p>
            </div>
            <label className="cursor-pointer bg-primary text-primary-foreground px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors">
              <input
                type="file"
                multiple
                accept="video/*"
                onChange={handleFileInput}
                className="hidden"
              />
              Choose Files
            </label>
          </div>
        </div>
      </div>

      {/* Uploaded Videos */}
      {videos.length > 0 && (
        <div className="space-y-4">
          <h4 className="font-medium">Uploaded Videos ({videos.length})</h4>
          {videos.map((video) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="border rounded-lg p-4 space-y-4"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-16 h-16 bg-muted rounded-lg overflow-hidden">
                    <video 
                      src={video.url} 
                      className="w-full h-full object-cover"
                      muted
                    />
                  </div>
                  <div>
                    <p className="font-medium">{video.name}</p>
                    <p className="text-sm text-muted-foreground">Video file</p>
                  </div>
                </div>
                <button
                  onClick={() => removeVideo(video.id)}
                  className="text-destructive hover:bg-destructive/10 p-2 rounded-lg transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>

              {/* Metadata Form */}
              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Software Used</label>
                  <select
                    value={video.metadata.software}
                    onChange={(e) => updateVideoMetadata(video.id, 'software', e.target.value)}
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  >
                    <option value="">Select software</option>
                    {videoMetadataOptions.software.map(option => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1">Camera/Device</label>
                  <select
                    value={video.metadata.camera}
                    onChange={(e) => updateVideoMetadata(video.id, 'camera', e.target.value)}
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  >
                    <option value="">Select camera</option>
                    {videoMetadataOptions.camera.map(option => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1">Edited Only?</label>
                  <select
                    value={video.metadata.editedOnly}
                    onChange={(e) => updateVideoMetadata(video.id, 'editedOnly', e.target.value)}
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  >
                    <option value="">Select option</option>
                    {videoMetadataOptions.editedOnly.map(option => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
}
