import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// 1) Parse current file path and print components
console.log('--- CURRENT FILE PATH COMPONENTS ---');
const currentFileParts = path.parse("OS-Module.js");
console.log('root:', currentFileParts.root);
console.log('dir :', currentFileParts.dir);
console.log('base:', currentFileParts.base);
console.log('ext :', currentFileParts.ext);
console.log('name:', currentFileParts.name);

// 2) Function to return directory name and file name
function getDirectoryAndFileName(filePath) {
  return {
    directoryName: filePath.dir,
    fileName: filePath.name,
  };
}
let result = getDirectoryAndFileName(currentFileParts);
console.log('Directory Name:', result.directoryName);
console.log('File Name     :', result.fileName);

console.log('\n--- DIRECTORY + FILE NAME FUNCTION ---');
const samplePath = 'C:\\Users\\A\\Desktop\\WAF\\test1.js';
const splitResult = getDirectoryAndFileName(path.parse(samplePath));
console.log('Input Path    :', samplePath);
console.log('Directory Name:', splitResult.directoryName);
console.log('File Name     :', splitResult.fileName);

// 3) Use path.join to create: project/data/files/data.txt
console.log('\n--- PATH.JOIN EXAMPLE ---');
const dataFilePath = path.join("C:\\Users\\A\\Desktop\\WAF",
    "M.Rayyan Bhatti_wafLab_task2_S26",
    "data.txt"
);
console.log('Joined File Path:', dataFilePath);

// Create folder structure and file so path is practical
const dataDir = path.dirname(dataFilePath);
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir);
  console.log('Created directory:', dataDir);
}

if (!fs.existsSync(dataFilePath)) {
  fs.writeFileSync(dataFilePath, 'This is data.txt created using path.join().\n');
  console.log('Created:', dataFilePath);
} else {
  console.log('Already exists:', dataFilePath);
}

// 4) Read all files in a folder and print only .js files
console.log('\n--- ONLY .JS FILES IN CURRENT FOLDER ---');
const items = fs.readdirSync("C:\\Users\\A\\Desktop\\WAF\\M.Rayyan Bhatti_wafLab_task2_S26");
const jsFiles = items.filter((item) => path.extname(item) === '.js');
if (jsFiles.length === 0) {
  console.log('No .js files found.');
} else {
  jsFiles.forEach((fileName) => console.log(fileName));
}

// 5) Normalize mixed paths and print directory/base/ext in table format
console.log('\n--- NORMALIZED PATH TABLE ---');
const inputPaths = [
  './OS-Module.js',
  '../WAF/test1.js',
  'C:/Users/A/Desktop/CG/Assignment3.cpp',
  '.\\project\\data\\files\\data.txt',
  'M.Rayyan Bhatti_wafLab_task2_S26/Path-Module.js',
];

function toAbsolutePath(inputPath) {
  if (path.isAbsolute(inputPath)) {
    return path.normalize(inputPath);
  }
  return path.resolve(__dirname, inputPath);
}

const tableData = inputPaths.map((inputPath) => {
  const absolutePath = toAbsolutePath(inputPath);
  return {
    input: inputPath,
    absolute: absolutePath,
    directory: path.dirname(absolutePath),
    baseName: path.basename(absolutePath),
    extension: path.extname(absolutePath) || '(none)',
  };
});

console.table(tableData);

// Extra: show path.relative and path.resolve clearly
console.log('--- RELATIVE + RESOLVE EXAMPLES ---');
const fromPath = path.join(__dirname, "OS-Module.js");  
const toPath = dataFilePath;
console.log('from:', fromPath);
console.log('to  :', toPath);
console.log('path.relative(from, to):', path.relative(fromPath, toPath));
console.log(
  'path.resolve("C:\\Users\\A\\Desktop\\WAF", "M.Rayyan Bhatti_wafLab_task2_S26", "data.txt"):',
  path.resolve("C:\\Users\\A\\Desktop\\WAF", "M.Rayyan Bhatti_wafLab_task2_S26", "data.txt")
);
