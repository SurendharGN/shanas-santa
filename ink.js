const wall=document.querySelector('canvas'),dog=document.querySelector('#love')
function draw(){
 const w=wall.width=1800,h=wall.height=1116,ctx=wall.getContext('2d')
 ctx.scale(1.8,1.8)
 let seed=428
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 function splat(x,y,r,color,n){
  ctx.fillStyle=color
  for(let i=0;i<n;i++){
   const a=rand()*Math.PI*2,d=rand()**1.5*r
   ctx.globalAlpha=.25+rand()*.72
   ctx.beginPath();ctx.arc(x+d*Math.cos(a),y+d*Math.sin(a)*.7,rand()**9*5+.5,0,7);ctx.fill()
  }
 }
 splat(151,421,103,'#102443',370)
 splat(844,191,104,'#102443',280)
 splat(709,422,74,'#4b2d20',65)
 splat(309,193,75,'#784327',115)
 splat(105,243,58,'#784327',65)
}
draw()
dog.addEventListener('click',()=>{
 dog.classList.remove('play')
 void dog.offsetWidth
 dog.classList.add('play')
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
 for(let i=0;i<6;i++){
  const heart=dog.querySelector('svg').cloneNode(true)
  heart.setAttribute('class','spark')
  heart.style.setProperty('--dx',(i-3)*55+'%')
  heart.style.setProperty('--dy',(-160-Math.random()*185)+'%')
  heart.style.setProperty('--angle',(Math.random()*80-40)+'deg')
  heart.style.animationDelay=i*55+'ms'
  dog.parentNode.append(heart)
  setTimeout(()=>heart.remove(),1800)
 }
})

