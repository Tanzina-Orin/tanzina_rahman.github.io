(()=>{
const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d'),root=document.documentElement,icons=document.querySelectorAll('.badge'),quiet=matchMedia('(prefers-reduced-motion: reduce)')
let seed=71
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
const stars=Array.from({length:175},()=>[rand()*600-300,rand()*500-250,rand()])
const points=Array.from({length:285},(_,i)=>{
 const y=1-2*(i+.5)/285,r=Math.sqrt(1-y*y),a=i*2.39996+rand()*.11
 return [r*Math.cos(a),y,r*Math.sin(a)]
})
const edges=[]
points.forEach(([a,b,c],i)=>points.slice(0,i).forEach(([d,e,f],j)=>{if((a-d)**2+(b-e)**2+(c-f)**2<.113)edges.push([i,j])}))
let tx=0,ty=0,x=0,y=0,t=0,last=0,raf,visible=true
function dot(a,b,r,color){ctx.fillStyle=color;ctx.beginPath();ctx.arc(a,b,r,0,Math.PI*2);ctx.fill()}
function line(a,b,c,d,color,w){ctx.strokeStyle=color;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(c,d);ctx.stroke()}
function render(ms){
 raf=0
 if(!visible)return
 if(!quiet.matches)raf=requestAnimationFrame(render)
 if(!quiet.matches&&ms-last<30)return
 t=quiet.matches?0:t+Math.min(60,ms-last)*.001;last=ms
 x+=(tx-x)*.12;y+=(ty-y)*.12
 const scroll=quiet.matches?0:Math.min(scrollY/innerHeight,1)
 ctx.setTransform(canvas.width/600,0,0,canvas.height/500,canvas.width/2,canvas.height/2);ctx.clearRect(-300,-250,600,500)
 for(const [a,b,r] of stars){ctx.globalAlpha=.4+.35*Math.sin(t*1.3+a);dot(a-x*r*16,b-y*r*14,r*1.5,'#cbbaff')}
 ctx.globalAlpha=1;ctx.translate(14*x,13*y+scroll*36)
 const a=t*.125+x*.59+scroll*1.7,b=y*.42-scroll*.4,sa=Math.sin(a),ca=Math.cos(a),sb=Math.sin(b),cb=Math.cos(b)
 function project([u,v,w]){
 const z=w*ca-u*sa
 return [(u*ca+w*sa)*160,(v*cb-z*sb)*160,z*cb+v*sb]
 }
 const mesh=points.map(project)
 const gradient=ctx.createLinearGradient(-150,-85,140,70)
 gradient.addColorStop(0,'#cd92ff');gradient.addColorStop(.45,'#8a83ff');gradient.addColorStop(1,'#4ffaff')
 function ring(front){
 ctx.save();ctx.rotate(-.39+scroll*.35+y*.12)
 ctx.strokeStyle=gradient;ctx.lineWidth=1.1;ctx.globalAlpha=.82;ctx.shadowColor='#9d84ff';ctx.shadowBlur=9
 for(let i=0;i<2;i++){
 ctx.beginPath();ctx.ellipse(0,0,254-i*13,72+i*10,0,front?0:Math.PI,front?Math.PI:Math.PI*2);ctx.stroke()
 ctx.globalAlpha=.32
 }
 const h=t*.65+2.48
 if((Math.sin(h)>0)===front){ctx.globalAlpha=1;ctx.shadowBlur=18;dot(Math.cos(h)*254,Math.sin(h)*72,5,'#fff');dot(Math.cos(h)*254,Math.sin(h)*72,3,'#dcdaff')}
 ctx.restore()
 }
 ring(false)
 const glow=ctx.createRadialGradient(0,0,0,0,0,180)
 ;[[0,'#11122f'],[.62,'#161744'],[.86,'#453b9f'],[.89,'#8074fbb0'],[1,'#856bff00']].forEach(([k,c])=>glow.addColorStop(k,c))
 dot(0,0,181,glow)
 for(const [i,j] of edges){
 const [u,v,w]=mesh[i],[l,m,n]=mesh[j],z=(w+n)/2
 ctx.globalAlpha=z<0?.095:.36+.35*z
 line(u,v,l,m,gradient,z<0?.65:1.05)
 }
 for(const [i,[u,v,w]] of mesh.entries()){
 ctx.globalAlpha=w<0?.26:1
 const r=i%7===0?3.2:1.7
 if(w>0&&i%3===0){ctx.shadowColor=u>0?'#26faff':'#af75ff';ctx.shadowBlur=14;dot(u,v,r*1.85,gradient);ctx.shadowBlur=0}
 dot(u,v,r,w>0?'#edfdff':gradient)
 }
 ctx.globalAlpha=1
 for(let i=0;i<edges.length;i+=31){
 const [p,q]=edges[i],[u,v,w]=mesh[p],[l,m,n]=mesh[q],k=(t*.62+i*.317)%1
 if(w>0&&n>0)dot(u+(l-u)*k,v+(m-v)*k,1.85,'white')
 }
 ring(true)
 icons.forEach((el,i)=>{
 const k=[-19,24,34][i]
 el.style.setProperty('--dx',x*k+'px')
 el.style.setProperty('--dy',(y*k*.8+scroll*k*1.5+(quiet.matches?0:Math.sin(t*1.2+i*2)*6))+'px')
 el.style.setProperty('--ry',x*19+'deg')
 })
}
function restart(){
 cancelAnimationFrame(raf);if(quiet.matches)x=y=tx=ty=0
 const scale=Math.min(devicePixelRatio,2)
 canvas.width=Math.round(canvas.clientWidth*scale);canvas.height=Math.round(canvas.clientHeight*scale)
 last=0;render(performance.now())
}
addEventListener('pointermove',e=>{
 if(quiet.matches||e.pointerType==='touch')return
 tx=2*e.clientX/innerWidth-1;ty=2*e.clientY/innerHeight-1
 root.style.setProperty('--mx',e.clientX+'px');root.style.setProperty('--my',e.clientY+'px')
})
document.addEventListener('pointerleave',()=>{tx=ty=0;root.style.setProperty('--mx','-500px')})
function progress(){root.style.setProperty('--progress',scrollY/Math.max(1,root.scrollHeight-innerHeight))}
addEventListener('scroll',progress,{passive:true});progress()
addEventListener('resize',restart);quiet.addEventListener('change',restart)
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;restart()}).observe(canvas)
const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('waiting');reveal.unobserve(e.target)}}))
document.querySelectorAll('article,.skills,.contact').forEach(el=>{if(el.getBoundingClientRect().top>innerHeight){el.classList.add('waiting');reveal.observe(el)}})
})()
