const fs=require('fs'),esbuild=require('esbuild'),path=require('path')
process.chdir(path.join(__dirname,'..'))
const read=f=>fs.readFileSync(f,'utf8')
const src=fs.readdirSync('src').filter(f=>f.endsWith('.js')).sort().map(f=>read('src/'+f)).join('')
const touch="const touchLane=matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>0;\n"
const build=esbuild.buildSync({stdin:{contents:touch+src.replace('quality: 1,','quality: touchLane?0:1,')+'\n'+read('online/touch.js'),resolveDir:path.resolve('logs')},bundle:true,write:false,minify:true})
const core=build.outputFiles[0].text
if(!read('Play.html').includes(read('dist/lane.js'))||/<\/script/i.test(core))throw Error('bundle')
const page=read('Play.html').replace(read('dist/lane.js'),()=>core).replace('</style>',()=>read('online/touch.css')+'</style>').replace('initial-scale=1','initial-scale=1,viewport-fit=cover')
fs.writeFileSync('online/index.html',page)
