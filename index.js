const markdownpdf = require('markdown-pdf');
const glob = require('glob');
const archiver = require('archiver');
const fs = require('fs');

const mdFiles = glob.sync('*.md');
const pdfFiles = mdFiles.map(function (mdFile) { return "wiki/" + mdFile.replace(".md", ".pdf") });

markdownpdf().from(mdFiles).to(pdfFiles, function () {
    pdfFiles.forEach(function (pdfFile) { console.log("Converted", pdfFile) });

    const archive = archiver('zip');
    const zipFile = fs.createWriteStream('wiki.zip');

    archive.directory('wiki/');
    archive.pipe(zipFile);
    archive.finalize();

    zipFile.on('close', function () {
        console.log("Created wiki.zip file with:", archive.pointer() + ' total bytes');
    });
});
