'use client';

import { motion } from 'framer-motion';
import CalendlyWidget from '../CalendlyWidget';

export default function Template1({ data }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/30">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center py-16 px-4"
      >
        {data.profilePhoto && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden border-4 border-primary/20"
          >
            <img 
              src={data.profilePhoto} 
              alt={data.name}
              className="w-full h-full object-cover"
            />
          </motion.div>
        )}
        
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-4xl md:text-5xl font-bold mb-4"
        >
          {data.name || 'Your Name'}
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
        >
          {data.bio || 'Your bio will appear here. Tell your story and what makes you unique.'}
        </motion.p>
      </motion.header>

      {/* Tools Section */}
      {data.tools && data.tools.length > 0 && (
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="py-12 px-4"
        >
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-center mb-8">Tools & Software</h2>
            <div className="flex flex-wrap justify-center gap-3">
              {data.tools.map((tool, index) => (
                <motion.span
                  key={tool}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                  className="bg-card border px-4 py-2 rounded-full text-sm font-medium shadow-sm"
                >
                  {tool}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.section>
      )}

      {/* Experience Section */}
      {data.experience && (
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="py-12 px-4"
        >
          <div className="max-w-4xl mx-auto">
            <div className="bg-card border rounded-2xl p-8 shadow-sm">
              <h2 className="text-2xl font-bold mb-6">Experience</h2>
              <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                {data.experience}
              </p>
            </div>
          </div>
        </motion.section>
      )}

      {/* Videos Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="py-12 px-4"
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-12">My Work</h2>
          
          <div className="grid gap-8">
            {/* Short Videos */}
            {data.shortVideos && data.shortVideos.length > 0 && (
              <div>
                <h3 className="text-xl font-semibold mb-6">Short-form Content</h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {data.shortVideos.map((video) => (
                    <motion.div
                      key={video.id}
                      whileHover={{ scale: 1.05 }}
                      className="bg-card border rounded-xl overflow-hidden shadow-sm"
                    >
                      <div className="aspect-video">
                        <video 
                          src={video.url}
                          controls
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-4">
                        <p className="font-medium mb-2">{video.name}</p>
                        <div className="text-xs text-muted-foreground space-y-1">
                          {video.metadata.software && <p>Software: {video.metadata.software}</p>}
                          {video.metadata.camera && <p>Camera: {video.metadata.camera}</p>}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* YouTube Video */}
            {data.youtubeLink && (
              <div>
                <h3 className="text-xl font-semibold mb-6">Featured Video</h3>
                <div className="bg-card border rounded-xl overflow-hidden shadow-sm">
                  <div className="aspect-video">
                    <iframe
                      src={`https://www.youtube.com/embed/${data.youtubeLink.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/)?.[1] || ''}`}
                      title="Featured Video"
                      className="w-full h-full"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </motion.section>

      {/* Contact Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.9 }}
        className="py-16 px-4 bg-muted/30"
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Let&apos;s Work Together</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Ready to bring your vision to life? Book a consultation with me.
          </p>
          <CalendlyWidget />
        </div>
      </motion.section>
    </div>
  );
}
