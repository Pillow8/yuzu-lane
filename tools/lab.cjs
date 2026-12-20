const fs=require('fs')
module.exports=async(p,open)=>{
 let src=fs.readFileSync('logs/scene.js','utf8')+`
 window.lab={pockets,terrain,results4,pos:(x,z,l=0,t=10)=>{exit();state.upper=false;slice=vista=ride=aboard=auto=false;state.time=t;state.inRoom=false;state.layer=l;space();locate(x,z);lens=null;dirty=true},view:(eye,look,fov=42,hero=false)=>{lens={eye,look,fov,hero};dirty=true},room:k=>enter(true,k),dest:()=>homes,valid,grid:()=>walkGrid(),actions:()=>options().map(o=>o.name),list:()=>stock.map(({id,num,dx,dz,x,z,w,d,h,n,k,key,title,rot})=>({id,num,dx,dz,x,z,w,d,h,n,k,key,title,rot})),go:pin,route:(x,z)=>plan({x,z}),line:(i,j)=>Object.assign(ways[i],{index:j,x:ways[i].stops[j][0],z:ways[i].stops[j][1],wait:4}),ready:()=>!auto,opts:state}
 `
 let b=require('esbuild').buildSync({stdin:{contents:src,resolveDir:process.cwd()+'/logs'},bundle:true,write:false})
 await p.route('**/lane.js',r=>r.fulfill({contentType:'text/javascript',body:b.outputFiles[0].text}))
 await open()
}
