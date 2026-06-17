const fs = require('fs');
const path = require('path');
const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
const deps = Object.assign({}, pkg.dependencies || {}, pkg.devDependencies || {}, pkg.peerDependencies || {});
const files = ['webpack.config.js', 'package.json'];
const walk = base => {
  if (!fs.existsSync(base)) return;
  for (const item of fs.readdirSync(base)) {
    const p = path.join(base, item);
    if (fs.statSync(p).isDirectory()) {
      walk(p);
    } else if (/\.(js|jsx|ts|tsx|json)$/.test(item)) {
      files.push(p);
    }
  }
};
walk('src');
walk('playground');
const unused = [];
for (const name of Object.keys(deps).sort()) {
  const patterns = [
    `require('${name}')`,
    `require(\"${name}\")`,
    `import '${name}'`,
    `import \"${name}\"`,
    `from '${name}'`,
    `from \"${name}\"`
  ];
  let found = false;
  for (const f of files) {
    const txt = fs.readFileSync(f, 'utf8');
    for (const pat of patterns) {
      if (txt.includes(pat)) {
        found = true;
        break;
      }
    }
    if (found) break;
  }
  if (!found) unused.push(name);
}
console.log(unused.join('\n'));