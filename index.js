const markdownpdf = require('markdown-pdf');
const glob = require('glob');

var mdDocs = glob.sync('*.md');
var pdfDocs = mdDocs.map(function (d) { return "out/" + d.replace(".md", ".pdf") });

markdownpdf().from(mdDocs).to(pdfDocs, function () {
    pdfDocs.forEach(function (d) { console.log("Created", d) })
});
