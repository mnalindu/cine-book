const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src');

const replacements = [
  { regex: /\bbg-\[#0b0c10\]/g, replace: 'bg-zinc-50 dark:bg-[#0b0c10]' },
  { regex: /\bbg-\[#171920\]/g, replace: 'bg-white dark:bg-[#171920]' },
  { regex: /\bbg-\[#121318\]/g, replace: 'bg-zinc-100 dark:bg-[#121318]' },
  
  { regex: /\btext-zinc-100\b/g, replace: 'text-zinc-900 dark:text-zinc-100' },
  { regex: /\btext-white\b/g, replace: 'text-zinc-900 dark:text-white' },
  { regex: /\btext-zinc-300\b/g, replace: 'text-zinc-700 dark:text-zinc-300' },
  { regex: /\btext-zinc-400\b/g, replace: 'text-zinc-600 dark:text-zinc-400' },
  
  { regex: /\bborder-zinc-800\b/g, replace: 'border-zinc-200 dark:border-zinc-800' },
  { regex: /\bborder-zinc-700\b/g, replace: 'border-zinc-300 dark:border-zinc-700' },
  
  // Specific cases for opacity versions
  { regex: /\bbg-\[#171920\]\/90/g, replace: 'bg-white/90 dark:bg-[#171920]/90' },
  { regex: /\bbg-\[#171920\]\/80/g, replace: 'bg-white/80 dark:bg-[#171920]/80' },
  { regex: /\bbg-\[#0b0c10\]\/80/g, replace: 'bg-zinc-50/80 dark:bg-[#0b0c10]/80' },
  { regex: /\bbg-\[#0b0c10\]\/90/g, replace: 'bg-zinc-50/90 dark:bg-[#0b0c10]/90' },
  { regex: /\bbg-\[#0b0c10\]\/60/g, replace: 'bg-zinc-50/60 dark:bg-[#0b0c10]/60' },
  { regex: /\bbg-\[#0b0c10\]\/40/g, replace: 'bg-zinc-50/40 dark:bg-[#0b0c10]/40' },
  { regex: /\bfrom-\[#0b0c10\]/g, replace: 'from-zinc-50 dark:from-[#0b0c10]' },
  { regex: /\bvia-\[#0b0c10\]/g, replace: 'via-zinc-50 dark:via-[#0b0c10]' },
  { regex: /\bto-\[#0b0c10\]/g, replace: 'to-zinc-50 dark:to-[#0b0c10]' },
  { regex: /\bfrom-\[#171920\]/g, replace: 'from-white dark:from-[#171920]' },
  
  { regex: /\bbg-zinc-800\b/g, replace: 'bg-zinc-200 dark:bg-zinc-800' },
  { regex: /\bbg-zinc-900\b/g, replace: 'bg-zinc-100 dark:bg-zinc-900' },
  { regex: /\bhover:bg-zinc-800\b/g, replace: 'hover:bg-zinc-200 dark:hover:bg-zinc-800' },
  { regex: /\bhover:border-zinc-700\b/g, replace: 'hover:border-zinc-300 dark:hover:border-zinc-700' },
];

function processDirectory(dir) {
  const files = fs.readdirSync(dir);
  
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      processDirectory(fullPath);
    } else if (fullPath.endsWith('.jsx')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      
      for (const rule of replacements) {
        content = content.replace(rule.regex, rule.replace);
      }
      
      fs.writeFileSync(fullPath, content);
      console.log(`Processed: ${fullPath}`);
    }
  }
}

processDirectory(srcDir);
console.log('Migration complete!');
