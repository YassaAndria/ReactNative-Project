const fs = require('fs');
const path = require('path');

const walk = (dir) => {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach((file) => {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) {
      results = results.concat(walk(file));
    } else {
      if (file.endsWith('.js')) results.push(file);
    }
  });
  return results;
};

const files = walk('./src');
files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  content = content.replace(/\.\.\/contexts/g, '../store');
  content = content.replace(/\.\.\/screens/g, '../views');
  content = content.replace(/\.\.\/components/g, '../ui');
  content = content.replace(/\.\.\/navigation/g, '../routes');
  content = content.replace(/\.\.\/api/g, '../services');
  content = content.replace(/#E63946/g, '#00E5FF'); // replace old red with new teal accent
  content = content.replace(/MovieNight/g, 'AuraStream'); 
  fs.writeFileSync(file, content);
});
console.log('done');
