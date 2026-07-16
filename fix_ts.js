const fs = require('fs');
const glob = require('glob'); // we don't have glob, just use raw fs

const dir = './components';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.tsx'));

for (const file of files) {
  const path = `${dir}/${file}`;
  let content = fs.readFileSync(path, 'utf8');
  content = content.replace(/type: "spring"/g, 'type: "spring" as any');
  content = content.replace(/import { Twitter, Linkedin, Github } from "lucide-react";/g, 'import { Link as LinkIcon } from "lucide-react";');
  content = content.replace(/<Twitter size={20} \/>/g, 'X');
  content = content.replace(/<Linkedin size={20} \/>/g, 'IN');
  fs.writeFileSync(path, content);
}
console.log('done');
