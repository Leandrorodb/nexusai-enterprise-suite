const fs = require('fs');
const path = require('path');

// Mapping of mangled UTF-8 bytes to correct Latin characters
const replaceMap = {
  'Ã§': 'ç',
  'Ãµ': 'õ',
  'Ãª': 'ê',
  'Ã³': 'ó',
  'Ã­': 'í',
  'Ã¡': 'á',
  'Ã£': 'ã',
  'Ã¢': 'â',
  'Ã\xa0': 'à',  // some editors might parse Ã followed by space incorrectly, using raw mapping
  'Ã‰': 'É',
  'Ã©': 'é',
  'Ãº': 'ú',
  'Ã€': 'À',
  'Ã ': 'à',
  'Ã“': 'Ó',
  'Ã‡': 'Ç',
  'Ã¢â‚¬Â¢': '•',
  'funcao': 'função',
  'memoria': 'memória',
  'integrações': 'integrações'
};

function processDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      processDir(fullPath);
    } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      let hasChanges = false;
      
      for (const [bad, good] of Object.entries(replaceMap)) {
        if (content.includes(bad)) {
          content = content.split(bad).join(good);
          hasChanges = true;
        }
      }
      
      if (hasChanges) {
        fs.writeFileSync(fullPath, content, 'utf8');
        console.log('Fixed encoding in:', fullPath);
      }
    }
  }
}

processDir('./src');
console.log('Encoding fix script completed.');
