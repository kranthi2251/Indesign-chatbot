/**
 * Curated knowledge base for InDesign Assistant.
 * Provides static RAG content for core InDesign concepts.
 */

export const INDESIGN_KNOWLEDGE = [
  {
    topic: 'IDML (InDesign Markup Language)',
    content: `
      IDML is an XML-based format used to represent InDesign documents. 
      Core components:
      - designmap.xml: The main manifest file.
      - Resources/: Contains Styles.xml, Graphic.xml, Fonts.xml.
      - Spreads/: Contains the actual page content (Story references, PageItems).
      - Stories/: Individual text containers.
      Technical Tip: When regenerating documents via IDML, ensure Story IDs match those referenced in the Spread XML.
    `
  },
  {
    topic: 'ExtendScript & JSX',
    content: `
      InDesign uses ExtendScript (a variant of ECMAScript 3). 
      Common Objects:
      - app.activeDocument: The currently open document.
      - app.activeDocument.pages: Collection of pages.
      - app.activeDocument.allPageItems: Flat list of all items (rectangles, text frames, etc).
      Coordinate System: InDesign uses [y1, x1, y2, x2] for geometric bounds.
      Scripting for CC vs CS6: CC introduced 'app.activeDocument.layoutWindows[0].activePage'.
    `
  },
  {
    topic: 'Master Pages & Document Setup',
    content: `
      - Facing Pages: Creates a spread layout (left/right pages).
      - Master Pages (now Parent Pages): Templates applied to document pages. 
      - Bleeds: Standard for print is 0.125in (3mm). 
      - Slugs: Area outside the trim and bleed for printer notes.
    `
  },
  {
    topic: 'Styles & Typography',
    content: `
      - Paragraph Styles: Control block-level formatting.
      - Character Styles: Control inline overrides (bold, color).
      - GREP Styles: Automatic formatting based on regex patterns (e.g., formatting any string of digits).
      - Leading: The space between baselines. 'Auto' leading is typically 120% of font size.
    `
  }
];
