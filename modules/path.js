const path = require("path");

// Basename apenas o nome do arquivo atual

console.log(path.basename(__filename)); // Output: path.js

// nome do diretório atual
console.log(path.dirname(__filename)); // Output: modules

//Extensão do arquivo
console.log(path.extname(__filename)); // Output: .js

//criar um objeto path
console.log(path.parse(__filename));

//Junte varios caminhos de arquivos
console.log(path.join(__dirname, "modules", "path.js")); // Output: modules/path.js
