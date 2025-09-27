'use client';

import { motion } from 'framer-motion';

const templates = [
  {
    id: 'template1',
    name: 'Minimal Card',
    description: 'Clean, minimal design with card-based layout',
    preview: '/api/placeholder/300/200',
    features: ['Card Layout', 'Minimal Design', 'Clean Typography']
  },
  {
    id: 'template2',
    name: 'Grid Hover',
    description: 'Interactive grid with smooth hover animations',
    preview: '/api/placeholder/300/200',
    features: ['Grid Layout', 'Hover Effects', 'Interactive Design']
  },
  {
    id: 'template3',
    name: 'Bold Typography',
    description: 'Modern design with bold typography focus',
    preview: '/api/placeholder/300/200',
    features: ['Bold Typography', 'Modern Layout', 'Strong Visual Hierarchy']
  }
];

export default function TemplateSelector({ selected, onSelect }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="space-y-4"
    >
      <div>
        <label className="block text-sm font-medium mb-2">Choose Template</label>
        <p className="text-sm text-muted-foreground mb-6">
          Select a template that best represents your style
        </p>
        
        <div className="grid gap-4">
          {templates.map((template) => (
            <motion.div
              key={template.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`border rounded-lg p-4 cursor-pointer transition-all ${
                selected === template.id 
                  ? 'border-primary bg-primary/5 ring-2 ring-primary/20' 
                  : 'border-border hover:border-primary/50'
              }`}
              onClick={() => onSelect(template.id)}
            >
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-20 h-16 bg-gradient-to-br from-muted to-muted-foreground/20 rounded-lg flex items-center justify-center">
                    <span className="text-xs font-medium text-muted-foreground">
                      {template.name.split(' ').map(word => word[0]).join('')}
                    </span>
                  </div>
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold">{template.name}</h4>
                    <div className={`w-4 h-4 rounded-full border-2 ${
                      selected === template.id 
                        ? 'border-primary bg-primary' 
                        : 'border-muted-foreground/30'
                    }`}>
                      {selected === template.id && (
                        <div className="w-full h-full rounded-full bg-primary-foreground scale-50" />
                      )}
                    </div>
                  </div>
                  
                  <p className="text-sm text-muted-foreground mb-3">
                    {template.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {template.features.map((feature) => (
                      <span
                        key={feature}
                        className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded-full"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
