'use client';

import { motion } from 'framer-motion';
import CalendlyWidget from '../CalendlyWidget';

export default function Template3({ data }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Bold Header */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="relative min-h-screen flex items-center justify-center px-8 py-20"
      >
        <div className="max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-12"
          >
            {data.profilePhoto && (
              <div className="w-48 h-48 mx-auto mb-12 rounded-full overflow-hidden border-8 border-primary/20 shadow-2xl">
                <img 
                  src={data.profilePhoto} 
                  alt={data.name}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-6xl md:text-8xl lg:text-9xl font-black mb-8 leading-none tracking-tight"
          >
            {data.name ? data.name.toUpperCase() : 'YOUR NAME'}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <p className="text-2xl md:text-3xl font-light text-muted-foreground leading-relaxed">
              {data.bio || 'Your bio will appear here. Tell your story and what makes you unique.'}
            </p>
          </motion.div>

          {data.tools && data.tools.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="mt-16"
            >
              <h2 className="text-4xl font-bold mb-8 tracking-wide">EXPERTISE</h2>
              <div className="flex flex-wrap justify-center gap-4">
                {data.tools.map((tool, index) => (
                  <motion.span
                    key={tool}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.4, delay: 0.9 + index * 0.05 }}
                    className="bg-primary text-primary-foreground px-6 py-3 text-lg font-bold tracking-wide uppercase shadow-lg hover:shadow-xl transition-all"
                  >
                    {tool}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          )}
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 border-2 border-primary rounded-full flex justify-center"
          >
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1 h-3 bg-primary rounded-full mt-2"
            />
          </motion.div>
        </motion.div>
      </motion.section>

      {/* Experience Section */}
      {data.experience && (
        <motion.section
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="py-32 px-8 bg-muted/50"
        >
          <div className="max-w-6xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-6xl md:text-7xl font-black mb-16 tracking-tight"
            >
              MY STORY
            </motion.h2>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-background border-l-8 border-primary p-12 shadow-2xl"
            >
              <p className="text-xl leading-relaxed whitespace-pre-line font-light">
                {data.experience}
              </p>
            </motion.div>
          </div>
        </motion.section>
      )}

      {/* Work Showcase */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="py-32 px-8"
      >
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-6xl md:text-7xl font-black mb-20 text-center tracking-tight"
          >
            FEATURED WORK
          </motion.h2>

          {/* YouTube Featured */}
          {data.youtubeLink && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="mb-20"
            >
              <div className="aspect-video max-w-5xl mx-auto rounded-3xl overflow-hidden shadow-2xl border-8 border-primary/20">
                <iframe
                  src={`https://www.youtube.com/embed/${data.youtubeLink.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/)?.[1] || ''}`}
                  title="Featured Video"
                  className="w-full h-full"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </motion.div>
          )}

          {/* Short Videos Grid */}
          {data.shortVideos && data.shortVideos.length > 0 && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {data.shortVideos.map((video, index) => (
                <motion.div
                  key={video.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ scale: 1.05, rotateY: 5 }}
                  transition={{ 
                    duration: 0.6, 
                    delay: index * 0.1,
                    hover: { duration: 0.3 }
                  }}
                  viewport={{ once: true }}
                  className="group"
                >
                  <div className="bg-card border-4 border-primary/20 rounded-2xl overflow-hidden shadow-xl group-hover:shadow-2xl group-hover:border-primary/40 transition-all duration-300">
                    <div className="aspect-video relative overflow-hidden">
                      <video 
                        src={video.url}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        muted
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                    <div className="p-6 bg-gradient-to-r from-primary/5 to-accent/5">
                      <h3 className="text-xl font-bold mb-3 tracking-wide uppercase">
                        {video.name}
                      </h3>
                      <div className="space-y-2 text-sm">
                        {video.metadata.software && (
                          <div className="flex items-center gap-3">
                            <div className="w-3 h-3 bg-primary" />
                            <span className="font-semibold uppercase tracking-wide">
                              {video.metadata.software}
                            </span>
                          </div>
                        )}
                        {video.metadata.camera && (
                          <div className="flex items-center gap-3">
                            <div className="w-3 h-3 bg-accent" />
                            <span className="font-semibold uppercase tracking-wide">
                              {video.metadata.camera}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </motion.section>

      {/* Contact CTA */}
      <motion.section
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="py-32 px-8 bg-gradient-to-br from-primary to-accent text-primary-foreground"
      >
        <div className="max-w-6xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-6xl md:text-8xl font-black mb-8 tracking-tight"
          >
            LET&apos;S CREATE
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-2xl md:text-3xl font-light mb-16 opacity-90"
          >
            SOMETHING EXTRAORDINARY TOGETHER
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <CalendlyWidget />
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
}
