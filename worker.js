const CDN="https://cdn.jsdelivr.net/npm";
let env, objects=[], ClassID, decodeImage;
async function setup(){
 const core=await import(`${CDN}/unity-asset-reader@2.0.0/+esm`);
 const tex=await import(`${CDN}/unity-asset-reader-texture@2.0.0/+esm`);
 ClassID=core.ClassID; decodeImage=tex.decodeImage;
 await tex.initTexture({wasmPath:`${CDN}/texture2ddecoder-wasm@1.2.6/wasm`});
}
function className(type){return Object.entries(ClassID||{}).find(([k,v])=>v===type)?.[0]||String(type)}
self.onmessage=async({data})=>{
 const {id,action}=data;
 try{
  if(action==="load"){
   await setup();
   const files=data.files.map(f=>({name:f.name,data:new Uint8Array(f.data)}));
   env=await (await import(`${CDN}/unity-asset-reader@2.0.0/+esm`)).open(files);
   objects=[...env.objects];
   const rows=objects.map((o,index)=>({index,type:o.type,className:className(o.type),pathId:String(o.pathId??""),size:Number(o.byteSize??o.size??0)}));
   self.postMessage({id,ok:true,rows});return;
  }
  if(action==="texture"){
   const obj=objects[data.index]; const parsed=obj.read();
   const result=await decodeTexture2D(parsed);
   const name=String(parsed.m_Name||parsed.name||`texture_${data.index}`);
   self.postMessage({id,ok:true,name,width:result.width,height:result.height,rgba:result.data.buffer},[result.data.buffer]);return;
  }
  if(action==="text"){
   const obj=objects[data.index]; const parsed=obj.read();
   let value=parsed.m_Script??parsed.script??parsed.text??JSON.stringify(parsed,null,2);
   self.postMessage({id,ok:true,name:String(parsed.m_Name||`text_${data.index}`),text:String(value)});return;
  }
  self.postMessage({id,ok:false,error:"Nieznana operacja."});
 }catch(e){self.postMessage({id,ok:false,error:e?.message||String(e)})}
};