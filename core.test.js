const test=require("node:test"),assert=require("node:assert/strict"),lib=require("pdf-lib"),{pageIndexes,merge,extract,optimize}=require("./core");
async function fixture(n){const doc=await lib.PDFDocument.create();for(let i=0;i<n;i++)doc.addPage([100+i,200]);return doc.save({useObjectStreams:false});}
test("ranges unique and ordered",()=>assert.deepEqual(pageIndexes("3,1-2,2",3),[2,0,1]));
test("out of range and invalid",()=>{assert.throws(()=>pageIndexes("0,1",3));assert.throws(()=>pageIndexes("1-4",3));});
test("merge actual PDF pages",async()=>{const b=await merge(lib,[await fixture(2),await fixture(1)]);assert.equal((await lib.PDFDocument.load(b)).getPageCount(),3);});
test("extract order",async()=>{const b=await extract(lib,await fixture(3),"3,1");const d=await lib.PDFDocument.load(b);assert.deepEqual(d.getPages().map(p=>p.getWidth()),[102,100]);});
test("optimization not larger and readable",async()=>{const b=await fixture(3),o=await optimize(lib,b);assert(o.length<=b.length);assert.equal((await lib.PDFDocument.load(o)).getPageCount(),3);});
