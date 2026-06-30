const fs = require('fs');
const path = require('path');

const outDir = path.join(__dirname, '..', 'src', 'content', 'seo');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

const samples = [
  { city: 'seattle', topic: 'start-a-ruck-club', title: 'How to start a ruck club in Seattle', description: 'Step-by-step guide to starting a ruck club in Seattle.' },
  { city: 'portland', topic: 'rucking-for-beginners', title: 'Rucking for Beginners in Portland', description: 'Beginner friendly rucking tips and meetups in Portland.' },
  { city: 'denver', topic: 'rucking-weight-guidelines', title: 'Rucking weight guidelines for Denver hikers', description: 'Recommended pack weights for rucking in urban and mountain terrain.' },
];

for (const s of samples) {
  const slug = `/seo/${s.topic}/${s.city}`;
  const filename = `${s.topic}-${s.city}.md`;
  const content = `---\n` +
    `title: "${s.title}"\n` +
    `description: "${s.description}"\n` +
    `slug: "${slug}"\n` +
    `date: "${new Date().toISOString()}"\n` +
    `---\n\n` +
    `# ${s.title}\n\n` +
    `${s.description}\n\n` +
    `## Local meetup ideas\n\n` +
    `- Organize weekly rucks at a consistent location\n` +
    `- Keep routes beginner-friendly and 3-6 miles\n`;

  fs.writeFileSync(path.join(outDir, filename), content, 'utf8');
  console.log('Wrote', filename);
}

console.log('Generated sample SEO pages in', outDir);
