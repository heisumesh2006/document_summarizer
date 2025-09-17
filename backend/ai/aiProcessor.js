const { spawn } = require('child_process');
const path = require('path');

function processWithAI(filePath) {
  return new Promise((resolve, reject) => {
    const scriptPath = path.join(__dirname, '../../ai/process_document.py');

    const pyProcess = spawn('python', [scriptPath, filePath]);

    let output = '';
    let errorOutput = '';

    pyProcess.stdout.on('data', (data) => {
      output += data.toString();
    });

    pyProcess.stderr.on('data', (data) => {
      errorOutput += data.toString();
    });

    pyProcess.on('close', (code) => {
      if (code !== 0) {
        console.error('Python error:', errorOutput);
        return reject(errorOutput);
      }
      resolve(output.trim());
    });
  });
}

module.exports = { processWithAI };
