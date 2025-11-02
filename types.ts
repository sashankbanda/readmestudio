// FIX: Define the Tone type based on its usage in constants.ts and ToneSelector.tsx.
export type Tone = 'Original' | 'Professional' | 'Casual' | 'Concise' | 'Detailed';

// FIX: Define types for style extraction based on usage in StyleExtractor.tsx.
export interface DetectedStyle {
  found: boolean;
  description?: string;
  markdown?: string;
  example?: string;
  style?: string;
}

export interface DetectedStyles {
  banner: DetectedStyle;
  badges: DetectedStyle;
  toc: DetectedStyle;
  sectionTitle: DetectedStyle;
  formattingPatterns: DetectedStyle;
}

export type SelectedStyles = Partial<Record<keyof DetectedStyles, boolean>>;

// Types for Component Library
export type LibraryCategory = 
    | 'Header / Banner' 
    | 'Badges' 
    | 'Installation / Setup' 
    | 'Usage Examples' 
    | 'Contributing' 
    | 'Tech Stack Icons' 
    | 'License / Footer' 
    | 'Social Links / Contact';

export interface LibraryComponentData {
    id: string;
    name: string;
    category: LibraryCategory;
    markdown: string;
}

// Types for Inspiration Gallery
export type InspirationCategory = 'Portfolio' | 'Open Source' | 'Minimal' | 'Dark' | 'Fancy';

export interface InspirationTemplate {
    id: string;
    title: string;
    category: InspirationCategory;
    tags: string[];
    previewImage: string;
    markdown: string;
}

export interface ImportedLayoutPart {
    name: string;
    markdown: string;
}

// FIX: Add missing DiagramTool type used in constants.ts for DIAGRAM_TOOLS.
export interface DiagramTool {
    category: string;
    name: string;
    description: string;
    url: string;
}

// Types for Badge Generator
export interface BadgeTemplate {
  id: string;
  label: string;
  // A function to generate the markdown from user/repo
  markdown: (user: string, repo: string) => string;
}