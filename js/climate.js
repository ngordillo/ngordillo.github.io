const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d')
const proj=d3.geoNaturalEarth1().rotate([165,0]).fitExtent([[2,2],[1598,908]],{type:'Sphere'})
const geo=d3.geoPath(proj,ctx),land=topojson.feature(atlas,atlas.objects.land)
const palette=d3.scaleLinear().domain([-5,-2,-.6,0,.6,2,5]).range(['#14287a','#087bc1','#61c7cf','#f8f7ed','#ffd397','#fa6a37','#a51023']).clamp(true)
const tip=document.querySelector('#tip'),month=document.querySelector('#month')
let data
function drawMap(index){
 data=anomalies[index]
 month.textContent='Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov'.split(' ')[index]+' 2026'
 period.setAttribute('aria-valuetext',month.textContent)
 canvas.setAttribute('aria-label','Sea surface temperature anomalies, '+month.textContent+' relative to 1971–2000')
 ctx.clearRect(0,0,1600,910)
 ctx.save()
 ctx.beginPath();geo({type:'Sphere'});ctx.clip()
 ctx.fillStyle='#edf1f1';ctx.fillRect(0,0,1600,910)
 for(let j=0;j<89;j++)for(let i=0;i<180;i++){
 let v=data[j*180+i];if(v===null)continue
 const lon=2*i,lat=2*j-88
 ctx.fillStyle=palette(v/100)
 let corners=[[lon-.99999,lat-1],[lon+.99999,lat-1],[lon+.99999,lat+1],[lon-.99999,lat+1]].map(proj)
 if(corners[1][0]<corners[0][0])corners[1]=proj([lon+.99999,lat-1]),corners[2]=proj([lon+.99999,lat+1])
 ctx.beginPath();for(let [x,y] of corners)ctx.lineTo(x,y);ctx.closePath();ctx.fill();ctx.strokeStyle=ctx.fillStyle;ctx.lineWidth=1;ctx.stroke()
 }
 ctx.beginPath();geo(land);ctx.fillStyle='#f0f1ec';ctx.fill();ctx.lineWidth=1;ctx.strokeStyle='#39495088';ctx.stroke()
 ctx.beginPath();geo(d3.geoGraticule().step([30,30])());ctx.strokeStyle='#25343a30';ctx.stroke()
 ctx.restore()
 ctx.beginPath();geo({type:'Sphere'});ctx.strokeStyle='#203d4a55';ctx.stroke()
}
const period=document.querySelector('#period')
period.oninput=()=>{tip.hidden=true;drawMap(+period.value)}
canvas.onpointermove=e=>{
 let {width,height}=canvas.getBoundingClientRect(),x=e.offsetX/width*1600,y=e.offsetY/height*910
 let [lon,lat]=proj.invert([x,y]),v=data[Math.round((lat+88)/2)*180+Math.round((lon+360)/2)%180]
 tip.hidden=true
 if(v==null||!Number.isFinite(lon)||Math.abs(proj([lon,lat])[0]-x)>1||d3.geoContains(land,[lon,lat]))return
 tip.textContent=Math.abs(Math.round(lat))+'°'+(lat>0?'N':'S')+' '+Math.abs(Math.round(lon))+'°'+(lon>0?'E':'W')+'   '+(v>0?'+':'')+(v/100).toFixed(2)+' °C'
 tip.style.left=Math.max(0,Math.min(width-183,e.offsetX-85))+'px';tip.style.top=e.offsetY-42+'px';tip.hidden=false
}
canvas.onpointerleave=()=>tip.hidden=true
drawMap(+period.value)
