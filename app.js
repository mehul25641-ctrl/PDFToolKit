"use strict";
const $=id=>document.getElementById(id);const size=n=>new Intl.NumberFormat("en-IN",{maximumFractionDigits:1}).format(n/1024)+" KB";
let pending=null,busy=false;
function clear(){pending=null;$("save").disabled=true;$("status").textContent="";$("result").textContent="";}
function refresh(){const v=$("mode").value;$("rangeWrap").hidden=v!=="extract";$("file").multiple=v==="merge";clear();}
$("mode").onchange=refresh;$("file").onchange=clear;$("range").oninput=clear;
$("run").onclick=async()=>{
 if(busy)return;clear();busy=true;$("run").disabled=true;["file","mode","range"].forEach(id=>$(id).disabled=true);
 try{
  if(!window.PDFLib)throw Error("PDF library could not load. Check your connection and reload.");
  const files=Array.from($("file").files),mode=$("mode").value;
  if(!files.length)throw Error("Choose a PDF file.");
  if(mode!=="merge"&&files.length!==1)throw Error("Choose exactly one PDF.");
  const total=files.reduce((s,f)=>s+f.size,0);
  if(total>50*1024*1024)throw Error("Total selection must be 50 MB or less.");
  $("status").textContent="Processing locally…";
  const buffers=await Promise.all(files.map(async f=>new Uint8Array(await f.arrayBuffer())));
  const bytes=mode==="merge"?await PDFToolKit.merge(PDFLib,buffers):mode==="extract"?await PDFToolKit.extract(PDFLib,buffers[0],$("range").value):await PDFToolKit.optimize(PDFLib,buffers[0]);
  const out=await PDFLib.PDFDocument.load(bytes);
  pending={bytes,name:mode==="merge"?"merged.pdf":mode==="extract"?"selected-pages.pdf":"optimized.pdf"};
  $("result").textContent=out.getPageCount()+" pages · "+size(bytes.length);
  $("status").textContent=mode==="optimize"?(bytes.length<total?"Reduced from "+size(total):"No safe size reduction found; original bytes retained."):"Ready to download.";
  $("save").disabled=false;
 }catch(e){$("status").textContent=e.message;}finally{busy=false;$("run").disabled=false;["file","mode","range"].forEach(id=>$(id).disabled=false);}
};
$("save").onclick=()=>{if(!pending)return;let u=URL.createObjectURL(new Blob([pending.bytes],{type:"application/pdf"}));let a=document.createElement("a");a.href=u;a.download=pending.name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);};refresh();
