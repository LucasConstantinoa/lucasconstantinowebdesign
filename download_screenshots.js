const fs = require('fs');
const path = require('path');
const https = require('https');

const dir = path.join(__dirname, 'public', 'showcase');
if (!fs.existsSync(dir)) {
  fs.mkdirSync(dir, { recursive: true });
}

const projects = [
  { name: 'prosul.png', url: 'https://i.imgur.com/PB34euV.png' },
  { name: 'vibecopier.png', url: 'https://i.imgur.com/YRDC2U4.png' },
  { name: 'leblanctubarao.png', url: 'https://i.imgur.com/hJ4MQOG.png' },
  { name: 'guinchinhos.png', url: 'https://i.imgur.com/AxCRrzK.png' }
];

console.log('Iniciando o download das imagens customizadas do Imgur...');

projects.forEach(project => {
  const outputPath = path.join(dir, project.name);
  const file = fs.createWriteStream(outputPath);
  
  https.get(project.url, response => {
    if (response.statusCode === 302 || response.statusCode === 301) {
      // Follow redirect if any
      https.get(response.headers.location, redirectResponse => {
        redirectResponse.pipe(file);
      });
    } else {
      response.pipe(file);
    }
    
    file.on('finish', () => {
      file.close();
      console.log(`✓ Imagem salva com sucesso: ${project.name}`);
    });
  }).on('error', err => {
    fs.unlink(outputPath, () => {});
    console.error(`✗ Erro ao baixar ${project.name}:`, err.message);
  });
});
