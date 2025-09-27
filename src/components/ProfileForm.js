'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

const toolsOptions = [
  'Adobe Photoshop', 'Adobe Illustrator', 'Adobe After Effects', 'Adobe Premiere Pro',
  'Figma', 'Sketch', 'Canva', 'Final Cut Pro', 'DaVinci Resolve', 'Blender',
  'Cinema 4D', 'Maya', 'Unity', 'Unreal Engine', 'React', 'Vue.js', 'Angular',
  'Node.js', 'Python', 'JavaScript', 'TypeScript', 'HTML/CSS'
];

export default function ProfileForm({ data, updateData }) {
  const [selectedTools, setSelectedTools] = useState(data.tools || []);

  const handleToolToggle = (tool) => {
    const newTools = selectedTools.includes(tool)
      ? selectedTools.filter(t => t !== tool)
      : [...selectedTools, tool];
    
    setSelectedTools(newTools);
    updateData('tools', newTools);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        updateData('profilePhoto', event.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="space-y-6"
    >
      {/* Name Field */}
      <div>
        <label className="block text-sm font-medium mb-2">Name *</label>
        <input
          type="text"
          value={data.name}
          onChange={(e) => updateData('name', e.target.value)}
          placeholder="Enter your full name"
          className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
        />
      </div>

      {/* Bio Field */}
      <div>
        <label className="block text-sm font-medium mb-2">Bio *</label>
        <textarea
          value={data.bio}
          onChange={(e) => updateData('bio', e.target.value)}
          placeholder="Tell us about yourself, your passion, and what makes you unique..."
          rows={4}
          className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none"
        />
      </div>

      {/* Profile Photo Upload */}
      <div>
        <label className="block text-sm font-medium mb-2">Profile Photo</label>
        <div className="flex items-center space-x-4">
          {data.profilePhoto && (
            <div className="w-16 h-16 rounded-full overflow-hidden bg-muted">
              <Image 
                src={data.profilePhoto} 
                alt="Profile" 
                width={64}
                height={64}
                className="w-full h-full object-cover"
                priority
              />
            </div>
          )}
          <label className="cursor-pointer bg-secondary text-secondary-foreground px-4 py-2 rounded-lg hover:bg-secondary/80 transition-colors">
            <input
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="hidden"
            />
            {data.profilePhoto ? 'Change Photo' : 'Upload Photo'}
          </label>
        </div>
      </div>

      {/* Tools/Software Selection */}
      <div>
        <label className="block text-sm font-medium mb-2">Tools & Software</label>
        <p className="text-sm text-muted-foreground mb-3">Select the tools you work with</p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2 max-h-48 overflow-y-auto border rounded-lg p-3">
          {toolsOptions.map((tool) => (
            <label key={tool} className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={selectedTools.includes(tool)}
                onChange={() => handleToolToggle(tool)}
                className="rounded border-gray-300 text-primary focus:ring-primary"
              />
              <span className="text-sm">{tool}</span>
            </label>
          ))}
        </div>
        {selectedTools.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {selectedTools.map((tool) => (
              <span
                key={tool}
                className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm flex items-center gap-1"
              >
                {tool}
                <button
                  onClick={() => handleToolToggle(tool)}
                  className="ml-1 hover:bg-primary/20 rounded-full p-0.5"
                >
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Experience Field */}
      <div>
        <label className="block text-sm font-medium mb-2">Experience</label>
        <textarea
          value={data.experience}
          onChange={(e) => updateData('experience', e.target.value)}
          placeholder="Describe your professional experience, key projects, achievements..."
          rows={4}
          className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none"
        />
      </div>
    </motion.div>
  );
}
