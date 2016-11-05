const markdownpdf = require('markdown-pdf');
const glob = require('glob');
const archiver = require('archiver');
const fs = require('fs');

var mdDocs = glob.sync('*.md');
var pdfDocs = mdDocs.map(function (d) { return "wiki/" + d.replace(".md", ".pdf") });

markdownpdf().from(mdDocs).to(pdfDocs, function () {
    pdfDocs.forEach(function (d) { console.log("Converted", d) });

    var output = fs.createWriteStream('wiki.zip');
    var archive = archiver('zip');

    output.on('close', function () {
        console.log("Created wiki.zip file with:", archive.pointer() + ' total bytes');
    });

    archive.pipe(output);
    archive.directory('wiki/');
    archive.finalize();
});
