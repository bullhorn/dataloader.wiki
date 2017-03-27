const markdownpdf = require('markdown-pdf');
const glob = require('glob');
const archiver = require('archiver');
const fs = require('fs');

var mdFiles = glob.sync('*.md');
var pdfFiles = mdFiles.map(function (mdFile) { return "wiki/" + mdFile.replace(".md", ".pdf") });

markdownpdf().from(mdFiles).to(pdfFiles, function () {
    pdfFiles.forEach(function (pdfFile) { console.log("Converted", pdfFile) });

    var archive = archiver('zip');
    var zipFile = fs.createWriteStream('wiki.zip');

    archive.directory('wiki/');
    archive.pipe(zipFile);
    archive.finalize();

    zipFile.on('close', function () {
        console.log("Created wiki.zip file with:", archive.pointer() + ' total bytes');
    });
});
