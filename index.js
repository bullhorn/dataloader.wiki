const markdownpdf = require('markdown-pdf');
const glob = require('glob');
const archiver = require('archiver');
const fs = require('fs');

var mdFiles = glob.sync('*.md');
var pdfFiles = mdFiles.map(function (mdFile) { return "wiki/" + mdFile.replace(".md", ".pdf") });

markdownpdf().from(mdFiles).to(pdfFiles, function () {
    pdfFiles.forEach(function (pdfFile) { console.log("Converted", pdfFile) });

    var zipFile = fs.createWriteStream('wiki.zip');
    var archive = archiver('zip');

    zipFile.on('close', function () {
        console.log("Created wiki.zip file with:", archive.pointer() + ' total bytes');
    });

    archive.pipe(zipFile);
    archive.directory('wiki/');
    archive.finalize();
});
