(function(root){
"use strict";
function pageIndexes(spec,count){
  const value=String(spec).trim(); if(!value || !Number.isInteger(count)||count<1) throw Error("Please specify pages, e.g. 1-3,5");
  const out=[],seen=new Set();
  for(const part of value.split(",")){
    const m=part.trim().match(/^(\d+)(?:\s*-\s*(\d+))?$/);
    if(!m) throw Error("Invalid page range: "+part);
    const start=Number(m[1]), end=Number(m[2]||m[1]);
    if(start<1||end<start||end>count)throw Error("Page range must be within 1–"+count);
    for(let n=start;n<=end;n++)if(!seen.has(n)){seen.add(n);out.push(n-1);}
  }return out;
}
async function merge(lib,files){
  if(!files.length)throw Error("Select at least one PDF");
  const out=await lib.PDFDocument.create();
  for(const bytes of files){const doc=await lib.PDFDocument.load(bytes);for(const p of await out.copyPages(doc,doc.getPageIndices()))out.addPage(p);}
  return out.save();
}
async function extract(lib,bytes,spec){
  const doc=await lib.PDFDocument.load(bytes),out=await lib.PDFDocument.create();
  for(const p of await out.copyPages(doc,pageIndexes(spec,doc.getPageCount())))out.addPage(p);
  return out.save();
}
async function optimize(lib,bytes){
  const doc=await lib.PDFDocument.load(bytes);
  const result=await doc.save({useObjectStreams:true,addDefaultPage:false});
  return result.length<bytes.length?result:bytes;
}
const api={pageIndexes,merge,extract,optimize};
if(typeof module!=="undefined"&&module.exports)module.exports=api;else root.PDFToolKit=api;
})(typeof window!=="undefined"?window:this);
