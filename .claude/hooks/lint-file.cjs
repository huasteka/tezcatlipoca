// PostToolUse hook: run ESLint --fix on the JS/Vue file Claude just edited.
// Exit 2 (stderr shown to Claude) when errors remain; otherwise stay silent.
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const LINTABLE = new Set(['.js', '.vue', '.cjs', '.mjs']);

let input = '';
process.stdin.on('data', (chunk) => { input += chunk; });
process.stdin.on('end', () => {
  let filePath;
  try {
    filePath = JSON.parse(input).tool_input?.file_path;
  } catch {
    process.exit(0);
  }
  if (!filePath) process.exit(0);

  const projectDir = path.resolve(process.env.CLAUDE_PROJECT_DIR || path.join(__dirname, '..', '..'));
  const absolute = path.resolve(projectDir, filePath);
  const relative = path.relative(projectDir, absolute);

  const outsideProject = relative.startsWith('..') || path.isAbsolute(relative);
  const ignoredDir = /^(node_modules|dist)([\\/]|$)/.test(relative);
  if (outsideProject || ignoredDir || !LINTABLE.has(path.extname(absolute))) process.exit(0);
  if (!fs.existsSync(absolute)) process.exit(0);

  const eslintBin = path.join(projectDir, 'node_modules', 'eslint', 'bin', 'eslint.js');
  if (!fs.existsSync(eslintBin)) process.exit(0); // dependencies not installed yet

  const result = spawnSync(process.execPath, [eslintBin, '--fix', absolute], {
    cwd: projectDir,
    encoding: 'utf8',
  });

  if (result.status !== 0) {
    process.stderr.write(`ESLint found problems in ${relative}:\n${result.stdout}${result.stderr}`);
    process.exit(2);
  }
  process.exit(0);
});
