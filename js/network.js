function showForecast(key){
 const cold=key==='cold', id=cold?9:21, result=cold?'Cold':'Warm'
 const scores=cold?[2.1,.6,.2]:[-.3,.5,2.1]
 const el=name=>document.getElementById(name), stages=el('stages'), play=el('play')
 const ink='#9abfbc',high=cold?'#85dafa':'#ffba77'
 const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
 const rect=(x,y,w,h,fill,stroke='none')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+fill+'" stroke="'+stroke+'"/>'
 const line=(x,y,a,b,color,weight=1)=>'<path d="M'+x+' '+y+' C'+(x+a)/2+' '+y+' '+(x+a)/2+' '+b+' '+a+' '+b+'" fill="none" stroke="'+color+'" stroke-width="'+weight+'"/>'
 const dot=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'
 const text=(x,y,v,c)=>'<text x="'+x+'" y="'+y+'" font-size="13" fill="'+c+'">'+v+'</text>'
 const map='<image href="images/'+key+'.png" width="178" height="44" x="11" y="43"/>'+rect(cold?80:94,cold?45:65,39,cold?40:20,'none','#152d34')
 const cnn=repeat(4,i=>repeat(4,j=>{
 const h=82-i*14
 return rect(10+i*42+j*4,65-h/2-j*4+6,27-i*4,h,'#24424a',j===3?high:ink)
 }))+repeat(2,i=>rect(177+i*7,50,4,30,high))
 const patches=repeat(3,i=>rect(16+5*i,45-i*6,156,48,'#1d3941',ink))+repeat(52,i=>rect(27+i%13*12,34+Math.floor(i/13)*12,10,10,i===(cold?19:46)?high:'#40616a'))
 const pos=i=>[42+i%10*13,32+Math.floor(i/10)*33]
 const neurons=repeat(30,i=>line(5,65,...pos(i),'#48636b66'))+repeat(30,i=>repeat(3,j=>line(...pos(i),195,33+j*32,'#89a5aa23')))+line(5,65,...pos(id),high,2)+line(...pos(id),195,cold?33:97,high,2)+repeat(30,i=>dot(...pos(i),i===id?6:4,i===id?high:['#86b8cd','#b7c5bf','#d5a785'][Math.floor(i/10)]))
 const outputs=scores.map((v,i)=>{
 const y=33+i*32,c=v===2.1?high:ink
 return line(0,y,15,y,c)+dot(15,y,4,c)+text(24,y+4,['Cold','Neutral','Warm'][i],c)+rect(90+Math.min(v,0)*30,y-4,Math.abs(v)*30,8,c)+text(162,y+4,v.toFixed(1),c)
 }).join('')
 const rows=[
 ['Rainfall','Input map',map,'Start with rainfall','The network sees tropical rainfall relative to typical conditions. Blue means wetter and orange means drier. The highlighted area matched the top prototype for this '+result.toLowerCase()+' forecast.'],
 ['Encoder','4 CNN blocks',cnn,'Extract features','Each block uses 16 filters to find local patterns, then averages neighboring values to shrink the map. Two final 1 × 1 convolutions turn those features into a 64-value description at each location.'],
 ['Patch grid','4 × 13 × 64',patches,'Keep the geography','The encoder produces 52 patches. Each has a 64-value description. ProtoLNet compares each patch with all 30 learned patterns using squared distance. A smaller distance gives a stronger match.'],
 ['Prototypes','Prototype '+id,neurons,'Match pattern and place','Each class has 10 prototypes. Each prototype weights its matches by location and keeps the strongest weighted match. Prototype '+id+' contributed the most to the '+result.toLowerCase()+' class. Open the location weights below to see where it mattered.'],
 ['Forecast',result+' · 2.1 points',outputs,'Combine the evidence','A learned weight connects each of the 30 prototypes to each class. The network adds their contributions. '+result+' wins with 2.1 points for days 14–18. These are class scores, not probabilities.']
 ]
 stages.innerHTML=rows.map(([title,sub,graphic])=>'<button type="button"><span>'+title+'</span><svg aria-hidden="true" viewBox="0 0 200 130">'+graphic+'</svg><small>'+sub+'</small></button>').join('')
 const buttons=[...stages.children]
 let timer,active=0
 function stop(){clearTimeout(timer);timer=null;play.textContent='Play walkthrough'}
 function select(i){
 active=i
 buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)))
 el('step').textContent='Stage '+(i+1)+' of 5'
 el('layer').textContent=rows[i][3]
 el('reason').textContent=rows[i][4]
 }
 function run(i){
 select(i)
 if(i===4){stop();return}
 play.textContent='Pause'
 timer=setTimeout(()=>run(i+1),6200)
 }
 if(play.cancelTrace)play.cancelTrace()
 play.cancelTrace=stop
 buttons.forEach((b,i)=>b.onclick=()=>{stop();select(i)})
 play.onclick=()=>{if(timer){stop();play.textContent='Resume'}else run(play.textContent==='Resume'?active:0)}
 select(0)
}
