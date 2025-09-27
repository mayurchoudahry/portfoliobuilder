'use client';

import { motion } from 'framer-motion';

export default function CalendlyWidget() {
  const handleBookingClick = () => {
    // In a real implementation, this would open Calendly
    // For now, we'll show a placeholder
    alert('Calendly integration would open here. Please configure your Calendly URL.');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="inline-block"
    >
      <button
        onClick={handleBookingClick}
        className="bg-primary text-primary-foreground px-8 py-4 rounded-lg text-lg font-semibold hover:bg-primary/90 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
      >
        Book Me Now
      </button>
      <p className="text-sm text-muted-foreground mt-3">
        Schedule a consultation to discuss your project
      </p>
    </motion.div>
  );
}
