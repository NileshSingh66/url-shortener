'use strict';

const { join } = require('path');
const { readFileSync, writeFileSync, existsSync } = require('fs');

const { compile } = require('pug');
const { Parser, HtmlRenderer } = require('commonmark');

const absolute = path => join(__dirname, path);

// 1. Check if README.md exists before reading
if (!existsSync(absolute('README.md'))) {
    console.error('Error: README.md not found. Please create one to generate the site content.');
    process.exit(1);
}

// 2. Parse the updated README.md (where you changed the name to TheNilesh)
const readmeContent = readFileSync(absolute('README.md'), 'utf8');
const markup = new HtmlRenderer().render(new Parser().parse(readmeContent));

// 3. Compile the pug template and inject the new markup
try {
    const templatePath = absolute('index.pug');
    if (!existsSync(templatePath)) {
        throw new Error('index.pug template not found.');
    }

    const compiler = compile(readFileSync(templatePath, 'utf8'), {
        filters: {
            commonmark() {
                return markup;
            }
        }
    });

    const html = compiler();

    // 4. Write the final version to the web folder
    writeFileSync(absolute('web/index.html'), html);
    
    console.log('Successfully updated web/index.html with your new branding!');
} catch (err) {
    console.error('Build failed:', err.message);
}