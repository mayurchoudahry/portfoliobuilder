'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from './Navbar';
import Footer from './Footer';
import ProfileForm from './ProfileForm';
import VideoUpload from './VideoUpload';
import YouTubeEmbed from './YouTubeEmbed';
import TemplateSelector from './TemplateSelector';
import PortfolioPreview from './PortfolioPreview';

export default function PlatformPage() {
  const [portfolioData, setPortfolioData] = useState({
    name: '',
    bio: '',
    profilePhoto: null,
    tools: [],
    experience: '',
    shortVideos: [],
    youtubeLink: '',
    selectedTemplate: 'template1'
  });

  const updatePortfolioData = (field, value) => {
    setPortfolioData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative py-20 px-4 text-center bg-gradient-to-br from-primary/5 to-accent/5">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Build Your Portfolio
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Create stunning portfolios in minutes. No coding required. Just fill in your details and watch your portfolio come to life.
          </p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-lg font-semibold hover:bg-primary/90 transition-colors cursor-pointer"
          >
            Get Started
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </motion.div>
        </motion.div>
      </section>

      {/* Main Content */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Left Column - Form Inputs */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-3xl font-bold mb-8">Build Your Portfolio</h2>
                
                <ProfileForm 
                  data={portfolioData}
                  updateData={updatePortfolioData}
                />
                
                <div className="mt-8">
                  <VideoUpload 
                    videos={portfolioData.shortVideos}
                    onUpdate={(videos) => updatePortfolioData('shortVideos', videos)}
                  />
                </div>
                
                <div className="mt-8">
                  <YouTubeEmbed 
                    link={portfolioData.youtubeLink}
                    onUpdate={(link) => updatePortfolioData('youtubeLink', link)}
                  />
                </div>
                
                <div className="mt-8">
                  <TemplateSelector 
                    selected={portfolioData.selectedTemplate}
                    onSelect={(template) => updatePortfolioData('selectedTemplate', template)}
                  />
                </div>
              </div>
            </motion.div>

            {/* Right Column - Live Preview */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="lg:sticky lg:top-8"
            >
              <div className="bg-card border rounded-lg p-6">
                <h3 className="text-2xl font-bold mb-6">Live Preview</h3>
                <PortfolioPreview data={portfolioData} />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
