// Strip page numbers from paraphrased quotes, keep only for direct quotes
import fs from 'fs';

const filePath = 'src/data/quotes.ts';
let content = fs.readFileSync(filePath, 'utf8');

// Direct quotes in the text field start with escaped quote: text: "\"..."
// Paraphrased quotes start with text: "Some text..."
// We need to detect text that begins with backslash-quote (escaped ")

const lines = content.split('\n');
const newLines = [];

for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  
  // Match source lines
  const sourceMatch = line.match(/^(\s*source: ")(.*)(",?\s*)$/);
  if (sourceMatch) {
    const prefix = sourceMatch[1];
    const sourceText = sourceMatch[2];
    const suffix = sourceMatch[3];
    
    // Look back at the previous line to find the text field
    // to determine if this is a direct quote or paraphrase
    let isDirectQuote = false;
    for (let j = i - 1; j >= Math.max(0, i - 5); j--) {
      const textLine = lines[j];
      if (textLine.includes('text:')) {
        // Direct quotes have text: "\"..." pattern
        isDirectQuote = /text:\s*"\\"/.test(textLine);
        break;
      }
    }
    
    if (!isDirectQuote) {
      // Remove page numbers: ", p. 123" or ", p. 123-124"
      const cleaned = sourceText.replace(/,\s*p\.\s*\d+(?:-\d+)?/g, '');
      newLines.push(prefix + cleaned + suffix);
    } else {
      newLines.push(line);
    }
  } else {
    newLines.push(line);
  }
}

fs.writeFileSync(filePath, newLines.join('\n'), 'utf8');
console.log('Done. Page numbers removed from paraphrased quotes.');
