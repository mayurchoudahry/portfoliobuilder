'use client';

import { motion } from 'framer-motion';
import CalendlyWidget from '../CalendlyWidget';

export default function Template2({ data }) {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Grid Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="min-h-screen grid lg:grid-cols-2 gap-0"
      >
        {/* Left Side - Profile Info */}
        <div className="flex items-center justify-center p-8 lg:p-16 bg-gradient-to-br from-primary/5 to-accent/5">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-lg"
          >
            {data.profilePhoto && (
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="w-40 h-40 mb-8 rounded-2xl overflow-hidden shadow-2xl"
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
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-5xl lg:text-6xl font-bold mb-6 leading-tight"
            >
              {data.name || 'Your Name'}
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-lg text-muted-foreground mb-8 leading-relaxed"
            >
              {data.bio || 'Your bio will appear here. Tell your story and what makes you unique.'}
            </motion.p>

            {data.tools && data.tools.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="flex flex-wrap gap-2 mb-8"
              >
                {data.tools.slice(0, 6).map((tool, index) => (
                  <motion.span
                    key={tool}
                    whileHover={{ scale: 1.1 }}
                    className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium"
                  >
                    {tool}
                  </motion.span>
                ))}
              </motion.div>
            )}
          </motion.div>
        </div>

        {/* Right Side - Featured Content */}
        <div className="flex items-center justify-center p-8 lg:p-16">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="w-full max-w-lg"
          >
            {data.youtubeLink ? (
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="aspect-video rounded-2xl overflow-hidden shadow-2xl"
              >
                <iframe
                  src={`https://www.youtube.com/embed/${data.youtubeLink.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/)?.[1] || ''}`}
                  title="Featured Video"
                  className="w-full h-full"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </motion.div>
            ) : data.shortVideos && data.shortVideos.length > 0 ? (
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="aspect-video rounded-2xl overflow-hidden shadow-2xl"
              >
                <video 
                  src={data.shortVideos[0].url}
                  controls
                  className="w-full h-full object-cover"
                />
              </motion.div>
            ) : (
              <div className="aspect-video rounded-2xl bg-gradient-to-br from-muted to-muted-foreground/20 flex items-center justify-center">
                <p className="text-muted-foreground text-center">
                  Your featured content will appear here
                </p>
              </div>
            )}
          </motion.div>
        </div>
      </motion.section>

      {/* Experience Section */}
      {data.experience && (
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="py-20 px-8 bg-muted/30"
        >
          <div className="max-w-4xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-4xl font-bold mb-12 text-center"
            >
              My Journey
            </motion.h2>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-card border rounded-3xl p-12 shadow-lg"
            >
              <p className="text-lg leading-relaxed whitespace-pre-line">
                {data.experience}
              </p>
            </motion.div>
          </div>
        </motion.section>
      )}

      {/* Work Grid */}
      {data.shortVideos && data.shortVideos.length > 0 && (
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="py-20 px-8"
        >
          <div className="max-w-6xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-4xl font-bold mb-16 text-center"
            >
              Recent Work
            </motion.h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {data.shortVideos.map((video, index) => (
                <motion.div
                  key={video.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -10, scale: 1.02 }}
                  transition={{ 
                    duration: 0.6, 
                    delay: index * 0.1,
                    hover: { duration: 0.3 }
                  }}
                  viewport={{ once: true }}
                  className="group cursor-pointer"
                >
                  <div className="bg-card border rounded-2xl overflow-hidden shadow-lg group-hover:shadow-2xl transition-all duration-300">
                    <div className="aspect-video relative overflow-hidden">
                      <video 
                        src={video.url}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        muted
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                    </div>
                    <div className="p-6">
                      <h3 className="font-semibold mb-3 group-hover:text-primary transition-colors">
                        {video.name}
                      </h3>
                      <div className="space-y-1 text-sm text-muted-foreground">
                        {video.metadata.software && (
                          <p className="flex items-center gap-2">
                            <span className="w-2 h-2 bg-primary rounded-full" />
                            {video.metadata.software}
                          </p>
                        )}
                        {video.metadata.camera && (
                          <p className="flex items-center gap-2">
                            <span className="w-2 h-2 bg-accent rounded-full" />
                            {video.metadata.camera}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>
      )}

      {/* Contact Section */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="py-20 px-8 bg-gradient-to-br from-primary/5 to-accent/5"
      >
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl font-bold mb-8"
          >
            Ready to Collaborate?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-xl text-muted-foreground mb-12"
          >
            Let&apos;s create something amazing together. Book your consultation now.
          </motion.p>
          <CalendlyWidget />
        </div>
      </motion.section>
    </div>
  );
}
