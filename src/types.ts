export type GradeLevel = 9 | 10 | 11 | 12;
export type Tab = 'dashboard' | 'gis' | 'admin';

export interface UnitContent {
  title: string;
  desc: string;
  videoId?: string;
  videoUrl?: string;
  pdfUrl?: string;
  pdfName?: string;
  color: string;
  icon: string;
  topics: { title: string; content: string }[];
  questions?: { q: string; options: string[]; answer: number }[];
}