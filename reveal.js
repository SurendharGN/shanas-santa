// The unanimated page is the finished print. Dropping the effects skips the intro.
const motion = matchMedia('(prefers-reduced-motion: reduce)')
const effects = []
let skipped = motion.matches
function finish() {
  skipped = true
  document.body.classList.remove('waiting')
  for (const effect of effects) effect.cancel()
  effects.length = 0
}
for (const event of ['pointerdown','keydown','focusin']) {
  document.addEventListener(event,finish,{once:true})
}
motion.addEventListener('change',finish)
function mural() {
  if (skipped) return finish()
  function paint(selector,delay,duration,frames,easing='linear') {
    for(const node of document.querySelectorAll(selector)){
      effects.push(node.animate(frames,{delay,duration,fill:'backwards',easing}))
    }
  }
  // A broken leading edge leaves short bristle marks as each pass crosses the wall.
  function brush(selector,start,duration,reverse=false){
    const edge = [3,-2,5,0,4,-1,7,1,4,0,6,-3,6,0,4]
    function stroke(x){
      const anchor = reverse ? 100 : 0
      const points = edge.map((n,i)=>
        (reverse?100-x-n:x+n)+'% '+(100*i/(edge.length-1))+'%')
      return 'polygon('+anchor+'% 0%,'+points.join(',')+','+anchor+'% 100%)'
    }
    paint(selector,start,duration,{clipPath:[stroke(-9),stroke(108)]},'cubic-bezier(.4,0,.32,1)')
  }
  // SVG text extends beyond its viewBox. Clip in local drawing coordinates.
  function write(selector,start,duration){
    const ns='http://www.w3.org/2000/svg'
    const clip=document.createElementNS(ns,'clipPath')
    const rect=document.createElementNS(ns,'rect')
    clip.id='line'+start
    rect.setAttribute('x','-50')
    rect.setAttribute('y','-400')
    rect.setAttribute('width','1160')
    rect.setAttribute('height','1500')
    clip.append(rect)
    document.querySelector('.verse defs').append(clip)
    document.querySelector(selector).setAttribute('clip-path','url(#'+clip.id+')')
    paint('#'+clip.id+' rect',start,duration,{width:['0px','1160px']})
  }
  write('.wide',0,2500)
  write('.tall text:first-child',0,1230)
  write('.tall text:last-child',1240,1260)
  brush('.wash',1450,1640,true)
  paint('canvas',2100,1020,{opacity:[0,1]},'steps(8)')
  paint('.heart',2660,640,{transform:['rotate(-36deg) scale(0)','rotate(-7deg) scale(1.22)','rotate(-14deg) scale(1)']},'ease-out')
  paint('#love img',3120,1630,[
    {transform:'translate(27%,12%) rotate(13deg) scale(.72)',opacity:0},
    {transform:'translate(16%,-4%) rotate(4deg) scale(.9)',opacity:1,offset:.35},
    {transform:'translate(-1%,-2%) rotate(-2deg)',offset:.79},
    {transform:'none'}
  ],'ease-in-out')
  brush('.tag span',4550,360)
  brush('.tag img',4850,1730)
  write('.last',6500,1780)
  paint('.sign',8110,580,{strokeDasharray:['0 1','1 1'],opacity:[0,1,1,1,1,1,1,1,1,1]},'ease-in-out')
  for (const [i,link] of ['a:first-child','a:last-child'].entries()){
    const start=8520+i*380
    paint(link,start,470,{opacity:[0,1],translate:['0 8px','0 0']},'ease-out')
    brush(link+' .mark',start+210,410)
    paint(link+' .down path',start+230,430,{strokeDasharray:['0 120','120 120']})
  }
  paint('.heart',9250,750,{scale:[1,1.2,1,1.12,1]},'ease-in-out')
  document.body.classList.remove('waiting')
}
const paper = new Image()
paper.src='paper.png'
Promise.race([
  Promise.allSettled([document.fonts.ready, ...[paper,...document.images].map(img=>img.decode())]),
  new Promise(resolve=>setTimeout(resolve,3000))
]).then(()=>requestAnimationFrame(()=>{try{mural()}catch(error){finish();console.error(error)}}))


