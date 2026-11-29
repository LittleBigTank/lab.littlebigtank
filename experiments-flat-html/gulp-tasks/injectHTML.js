
const fs = require('fs/promises');
const path = require('path');

module.exports = (projectPath, htmlFile, marker, content) => {
    return async function injectHTML() {
        const filePath = path.join(projectPath, htmlFile);

        let html = await fs.readFile(filePath, 'utf8');

        const startMarker = `<!-- ${marker}:start -->`;
        const endMarker = `<!-- ${marker}:end -->`;
        const replacement = `${startMarker}${content}${endMarker}`;

        const start = html.indexOf(startMarker);
        const end = html.indexOf(endMarker);

        if (start !== -1 && end !== -1 && end > start) {
            // replace existing injected content
            html = html.slice(0, start) + replacement + html.slice(end + endMarker.length);
        } else {
            // insert before closing head tag
            if (!html.includes('</head>'))
                throw new Error(`Could not find </head> in ${filePath}`);

            html = html.replace('</head>', `${replacement}\n</head>`);
        }

        await fs.writeFile(filePath, html, 'utf8');
    };
};