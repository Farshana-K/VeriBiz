const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '../dist');
function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const file = path.join(dir, entry.name);
        if (entry.isDirectory()) walk(file);
        else if (file.endsWith('.js')) {
            const source = fs.readFileSync(file, 'utf8');
            fs.writeFileSync(file, source.replace(/require\(["']@\/([^"']+)["']\)/g, (_, target) => {
                let relative = path.relative(path.dirname(file), path.join(root, target)).split(path.sep).join('/');
                if (!relative.startsWith('.')) relative = './' + relative;
                return `require(${JSON.stringify(relative)})`;
            }));
        }
    }
}
walk(root);
