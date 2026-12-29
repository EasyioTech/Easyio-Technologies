'use client';

import { m } from 'framer-motion';
import React from 'react';

interface PremiumHeadingProps {
  text: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  delay?: number;
  highlightWords?: string[];
  highlightClassName?: string;
}

export const PremiumHeading: React.FC<PremiumHeadingProps> = ({
  text,
  className = "",
  as: Tag = 'h1',
  delay = 0,
  highlightWords = [],
  highlightClassName = "font-serif italic font-medium text-zinc-900"
}) => {
  const words = text.split(' ');

  // The text is rendered once, with real spaces, so crawlers read it as written.
  return (
    <Tag className={className}>
      {words.map((word, index) => {
        const isHighlighted = highlightWords.some(h => word.toLowerCase().includes(h.toLowerCase()));
        return (
          <React.Fragment key={index}>
            {index > 0 && ' '}
            <span
              className={`inline-block md:animate-heading-word ${isHighlighted ? highlightClassName : ''}`}
              style={{ animationDelay: `${delay + 0.1 + index * 0.12}s` }}
            >
              {word}
            </span>
          </React.Fragment>
        );
      })}
    </Tag>
  );
};

export const PremiumSubheading: React.FC<{ text: string; className?: string; delay?: number }> = ({ 
  text, 
  className = "", 
  delay = 0.5 
}) => {
  return (
    <m.p
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ 
        delay, 
        duration: 0.8, 
        ease: [0.2, 0.65, 0.3, 0.9] as const 
      }}
      className={className}
    >
      {text}
    </m.p>
  );
};
