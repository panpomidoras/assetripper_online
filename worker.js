import { load, classIdName } from "https://cdn.jsdelivr.net/npm/unity-asset-reader/+esm";
import { initTexture, decodeImage } from "https://cdn.jsdelivr.net/npm/unity-asset-reader-texture/+esm";
let env, assets=[];
let textureReady=false;
self.onmessage=async({data})=>{const {id,action}=data;try{if(action==="load"){const files=data.files.map(f=>({name:f.name,data:new Uint8Array(f.data)}));env=load(files);assets=[...env.assets()];const rows=assets.map((a,index)=>({index,type:a.type==="Other"?(a.typeName||"Other"):a.type,name:a.name||"",path:a.path||"",file:a.file||"",pathId:String(a.pathId)}));self.postMessage({id,ok:true,rows});return}
if(action==="texture"){if(!textureReady){await initTexture({wasmPath:"https://cdn.jsdelivr.net/npm/texture2ddecoder-wasm@1/wasm"});textureReady=true}const a=assets[data.index];const image=await decodeImage(a);self.postMessage({id,ok:true,name:a.name,width:image.width,height:image.height,rgba:image.rgba.buffer},[image.rgba.buffer]);return}
if(action==="text"){const a=assets[data.index];const text=a.data?.text??new TextDecoder().decode(a.data?.bytes||new Uint8Array());self.postMessage({id,ok:true,name:a.name,text});return}
throw new Error("Nieznana operacja")}catch(e){self.postMessage({id,ok:false,error:e?.message||String(e)})}};