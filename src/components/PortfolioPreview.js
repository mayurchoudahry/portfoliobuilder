'use client';

import { motion } from 'framer-motion';
import Template1 from './templates/Template1';
import Template2 from './templates/Template2';
import Template3 from './templates/Template3';

const templates = {
  template1: Template1,
  template2: Template2,
  template3: Template3
};

export default function PortfolioPreview({ data }) {
  const SelectedTemplate = templates[data.selectedTemplate] || Template1;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="w-full h-[600px] overflow-y-auto border rounded-lg bg-background"
    >
      <div className="transform scale-75 origin-top-left w-[133.33%] h-[133.33%]">
        <SelectedTemplate data={data} />
      </div>
    </motion.div>
  );
}
