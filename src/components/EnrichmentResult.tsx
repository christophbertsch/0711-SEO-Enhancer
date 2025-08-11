
import React from 'react';
import { EnrichedData } from '../types';
import { Sparkles } from './IconComponents';

interface EnrichmentResultProps {
  data: EnrichedData;
}

export const EnrichmentResult: React.FC<EnrichmentResultProps> = ({ data }) => {
  
  // A simple markdown to HTML converter for paragraphs and bullet points
  const formatDescription = (text: string) => {
    return text
      .split('\n')
      .map((line, index) => {
        line = line.trim();
        if (line.startsWith('* ') || line.startsWith('- ')) {
          return <li key={index} className="ml-5 mb-1">{line.substring(2)}</li>;
        }
        if (line) {
          return <p key={index} className="mb-3">{line}</p>;
        }
        return null;
      })
      .filter(Boolean);
  };
    
  return (
    <div className="bg-base-100 p-6 rounded-2xl shadow-lg animate-fade-in">
      <div className="flex items-center gap-3 mb-4">
        <Sparkles className="w-8 h-8 text-brand-secondary" />
        <h3 className="text-2xl font-bold text-brand-primary">AI Enriched Content</h3>
      </div>
      <div className="space-y-6">
        <div className="p-4 bg-base-200 rounded-lg">
          <h4 className="font-bold text-lg mb-1">SEO Title</h4>
          <p className="text-base-content font-semibold text-blue-800">{data.seoTitle}</p>
          <p className="text-sm text-base-content-secondary">{data.seoTitle.length} characters</p>
        </div>
        <div className="p-4 bg-base-200 rounded-lg">
          <h4 className="font-bold text-lg mb-1">Meta Description</h4>
          <p className="text-base-content">{data.metaDescription}</p>
          <p className="text-sm text-base-content-secondary">{data.metaDescription.length} characters</p>
        </div>
        <div className="p-4 bg-base-200 rounded-lg">
          <h4 className="font-bold text-lg mb-2">Enriched Product Description</h4>
          <div className="prose prose-blue max-w-none text-base-content">
            {formatDescription(data.enrichedDescription)}
          </div>
        </div>
      </div>
    </div>
  );
};
