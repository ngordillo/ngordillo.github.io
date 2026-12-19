const pick=id=>document.getElementById(id)
for(const b of document.querySelectorAll('[data-case]'))b.onclick=()=>{
 const key=b.dataset.case,cold=key==='cold'
 for(const t of document.querySelectorAll('[data-case]'))t.setAttribute('aria-pressed',t===b)
 showForecast(key)
 pick('weights').src='images/'+key+'grid.png'
 pick('sample').src='images/'+key+'.png'
 pick('match').src='images/'+key+'match.png'
 pick('prototype').textContent=cold?'Strongest match · Cold prototype 9':'Strongest match · Warm prototype 21'
 pick('outcome').textContent=cold?'Cold':'Warm'
 pick('explain').textContent=cold?'A dry band along the equator with wetter conditions to the north matched a La Niña-like pattern. Prototype 9 alone contributed about 1.2 of the 2.1 cold points.':'The wet band sits above a dry patch in the tropical Pacific. Several prototypes supported a warm forecast, each adding at least half a point.'
 document.querySelectorAll('.score').forEach((row,i)=>{
 const value=(cold?[2.1,.6,.2]:[-.3,.5,2.1])[i]
 row.querySelector('output').textContent=value
 row.style.setProperty('--start',value<0?'7.4%':'18.52%')
 row.style.setProperty('--size',Math.abs(value)/2.7*100+'%')
 row.classList.toggle('winner',value===2.1)
 })
}
document.querySelector('[data-case]').click()
