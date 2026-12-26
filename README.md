# PDFToolKit
**[Open the free website](https://mehul25641-ctrl.github.io/PDFToolKit/)** — no account or installation required.

Browser-based PDF merge, selected-page extraction and lossless structural optimization. Download the source ZIP, extract it and open index.html; a connection is needed to load pdf-lib 1.17.1 from jsDelivr. Document bytes are processed by the browser, not sent to an application server.

## Limits
50 MB total input. No password bypass, digital-signature preservation, guaranteed compression, image recompression or OCR. Merge and extraction copy page content, not every document-level feature; check output before relying on it. Optimize retains the original bytes when the reserialized result is not smaller. Avoid signed/encrypted documents. File order is the browser's selection order.

ગુજરાતી: PDF ભેગા કરો, પાના અલગ કરો અથવા નુકસાન વગર નાની સાઇઝ કરવાનો પ્રયાસ કરો.

## Tests
Node.js 20+, npm install, npm test. Uses the MIT-licensed [pdf-lib](https://pdf-lib.js.org/) library. Do not share sensitive documents in issue reports. MIT License for this project's code.
