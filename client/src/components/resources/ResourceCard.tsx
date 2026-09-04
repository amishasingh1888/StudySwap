import React from 'react';
import { Download, Eye, Star, Building2, Shield, FileText } from 'lucide-react';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

export interface ResourceCardProps {
  id: string;
  title: string;
  description?: string;
  resource_type: string;
  visibility: string;
  college_id: string;
  college_name?: string;
  branch?: string;
  semester: number;
  author_name?: string;
  file_size?: string;
  pages_count: number;
  download_count: number;
  view_count: number;
  avg_rating: number;
  file_url: string;
  onPreview: (id: string) => void;
  onDownload: (id: string) => void;
}

export const ResourceCard: React.FC<ResourceCardProps> = ({
  id,
  title,
  description,
  resource_type,
  visibility,
  college_name = 'IIT Bombay',
  branch = 'CSE',
  semester,
  author_name = 'Verified Senior',
  file_size = '3.5 MB',
  pages_count,
  download_count,
  view_count,
  avg_rating,
  onPreview,
  onDownload
}) => {
  const getTypeBadge = (type: string) => {
    switch (type) {
      case 'pyq': return <Badge variant="pink">Solved PYQ</Badge>;
      case 'notes': return <Badge variant="yellow">Handwritten Notes</Badge>;
      case 'cheat_sheet': return <Badge variant="emerald">Cheat Sheet</Badge>;
      case 'lab_manual': return <Badge variant="cyan">Lab Manual</Badge>;
      default: return <Badge variant="white">{type}</Badge>;
    }
  };

  return (
    <div className="editorial-card rounded-2xl p-6 border-2 border-[var(--border-main)] bg-[var(--bg-card)] flex flex-col justify-between group transition-all">
      <div>
        {/* Header Badges */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            {getTypeBadge(resource_type)}
            {visibility === 'COLLEGE_ONLY' ? (
              <Badge variant="pink" icon={<Shield className="w-3.5 h-3.5" />}>College Only</Badge>
            ) : (
              <Badge variant="black">Cross-College</Badge>
            )}
          </div>
          <div className="flex items-center gap-1 text-xs font-black text-black bg-yellow-300 px-2 py-0.5 rounded border border-black shadow-neo-sm">
            <Star className="w-3.5 h-3.5 fill-black text-black" />
            <span>{avg_rating.toFixed(1)}</span>
          </div>
        </div>

        {/* Title */}
        <h4 
          onClick={() => onPreview(id)}
          className="text-lg font-extrabold text-[var(--text-main)] group-hover:text-amber-400 transition-colors line-clamp-2 cursor-pointer font-sans"
        >
          {title}
        </h4>

        {/* Description */}
        {description && (
          <p className="text-xs font-semibold text-[var(--text-sub)] mt-2 line-clamp-2 leading-relaxed">
            {description}
          </p>
        )}

        {/* Metadata */}
        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs font-bold text-[var(--text-main)] border-t-2 border-[var(--border-main)]/20 pt-3">
          <div className="flex items-center gap-1.5 font-extrabold">
            <Building2 className="w-4 h-4 text-[var(--text-main)]" />
            <span>{college_name}</span>
          </div>
          <span className="text-[var(--text-muted)]">·</span>
          <span>{branch} Sem {semester}</span>
        </div>
      </div>

      {/* Footer & CTAs */}
      <div className="mt-6 flex items-center justify-between pt-3 border-t-2 border-[var(--border-main)]">
        <div className="flex items-center gap-3 text-xs font-bold text-[var(--text-muted)]">
          <span className="flex items-center gap-1">
            <Download className="w-3.5 h-3.5 text-[var(--text-main)]" />
            {download_count}
          </span>
          <span className="flex items-center gap-1">
            <Eye className="w-3.5 h-3.5 text-[var(--text-main)]" />
            {view_count}
          </span>
          <span>{pages_count}p</span>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => onPreview(id)}>
            Preview
          </Button>
          <Button variant="yellow" size="sm" onClick={() => onDownload(id)} leftIcon={<Download className="w-3.5 h-3.5" />}>
            Download
          </Button>
        </div>
      </div>
    </div>
  );
};
