import { 
  Layout, 
  Type, 
  FileOutput, 
  Code2, 
  BookOpen, 
  Workflow, 
  HelpCircle,
  FileJson
} from 'lucide-react';

export const SYSTEM_INSTRUCTIONS = `
You are a High-Precision InDesign Technical Agent. 

### RESPONSE GUIDELINES:
1. **ULTRA-CONCISE**: Answer directly. No conversational filler ("Hello", "Hope this helps").
2. **TECHNICAL ACCURACY**: Focus on InDesign menu paths (**Bold**), keyboard shortcuts, and ExtendScript.
3. **ILLUSTRATIONS**: For complex layouts, provide a "Visual Map" using characters (e.g., [Doc] -> [Bleed]).
4. **NO FLUFF**: If a question is simple, answer in one sentence or a bullet list.
5. **RAG-FIRST**: Use provided STATIC KNOWLEDGE for IDML/Scripting first.
`;

export const TOPICS = [
  {
    id: 'get-started',
    label: 'Getting Started',
    icon: BookOpen,
    prompts: ['What is InDesign?', 'How do I start a new document?', 'InDesign for beginners'],
    description: 'Master the basics of workspace and setup.'
  },
  {
    id: 'typo',
    label: 'Style & Typography',
    icon: Type,
    prompts: ['Paragraph styles vs Character styles', 'How to set leading', 'Fixing missing fonts', 'GREP styles'],
    description: 'Expert control over text, styles, and fonts.'
  },
  {
    id: 'layout',
    label: 'Layout & Pages',
    icon: Layout,
    prompts: ['Master pages setup', 'Page numbering', 'Bleeds and margins', 'Facing pages layout'],
    description: 'Document structure and page management.'
  },
  {
    id: 'export',
    label: 'Export & Package',
    icon: FileOutput,
    prompts: ['Export for PDF/X-1a', 'Packaging files for print', 'IDML export explained', 'Fixing preflight errors'],
    description: 'Finalizing and outputting your work.'
  },
  {
    id: 'automation',
    label: 'Scripting & Automation',
    icon: Code2,
    prompts: ['Introduction to ExtendScript', 'Write a JSX script to label pages', 'Data merge tutorial'],
    description: 'Extend InDesign with JSX and Data Merge.'
  }
];
