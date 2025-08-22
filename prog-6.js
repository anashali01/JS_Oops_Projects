class DocumentExporter {
    export(content) {
        console.log("By Default export:", content);
    }
};
class PDFExporter extends DocumentExporter {
    export(content) {
        console.log("Currently Exporting PDF:", content);
    }
};
class DocxExporter extends DocumentExporter {
    export(content) {
        console.log("Currently Exporting DOCX:", content);
    }
};
function exportFile(content, exporter) {
    exporter.export(content);
};
let content = "This is the data of Document.";
exportFile(content, new PDFExporter());
exportFile(content, new DocxExporter());