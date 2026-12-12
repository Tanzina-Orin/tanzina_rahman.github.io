const projects=[
['Electricity consumption analytics','Python · pandas · Parquet','I analysed 35,040 electricity readings from a steel factory to find peak demand and compare storage formats.','I used 15-minute readings to explore how a smart meter system could track industrial activity. Dividing each interval’s energy use by 0.25 hours gave me its average power demand.','The highest interval average was 628.72 kW on 22 November 2018. Saving the same data as Parquet instead of CSV reduced file size by 83.5%. A separate example with fictional textile data explored how to compare electricity use per metre of fabric.','power','Distribution of 15-minute average loads at the steel factory','#c0a7ff','#533993',Array.from({length:27},(_,i)=>'<path stroke-width="7" d="M'+(20+i*10)+' 102v-'+Math.round(27+Math.cos(i*.77)*9+Math.sin(i/9)*35+Math.cos(i*.39)*13)+'"/>').join('')],
['Forecasting inflation in Bangladesh','Python · scikit-learn · Time series','Could a machine learning model predict monthly inflation better than simply repeating the last known rate?','I combined economic data from the Asian Development Bank and the Bank for International Settlements. I used earlier inflation rates and rolling averages to train linear regression and random forest models, keeping the newest observations for testing.','Linear regression performed best among the machine learning models. The simple baseline still had a lower mean absolute error on the test set, which made it the stronger choice for that comparison.','prices','Bangladesh inflation rate over time','#75e6dc','#175b63','<path opacity=".25" d="M10 30H290M10 60H290M10 90H290"/><path d="M10 93L44 79L73 84L105 48L133 70L168 56L195 67L235 23L259 39L290 15"/><path stroke-dasharray="5 7" opacity=".65" d="M10 107L50 85L97 91L158 63L210 84L290 41"/>'],
['Savar to Pallabi route planning','Python · A* search · Hill climbing','I modelled local roads as a graph and compared search methods for a direct trip and a journey with four stops.','A* found a 16.9 km path from Savar New Market to Pallabi Metro Station in my graph. I checked the distance with Uniform Cost Search.','For the four-stop trip, both hill climbing methods found a best route of 21.1 km. Random restart reached that result in 20 of 20 trials, compared with 7 of 20 for steepest ascent. Random restart also took more moves.','route','Graph of road distances from Savar to Pallabi','#ffb4ce','#713752','<path opacity=".4" d="M30 86L85 20L142 85L225 95L270 30L162 24L85 20L88 64L225 95"/><path d="M30 86L88 64L142 85L162 24L270 30"/>'+[[30,86],[88,64],[142,85],[162,24],[270,30],[85,20],[225,95]].map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="7" fill="#332036"/>').join('')],
['Ink and Paper','Java · NetBeans · OOP','A bookshop application that helped me practise object-oriented programming in Java.','I built Ink and Paper in NetBeans as a university project. I used the familiar setting of a bookshop to explore how to represent real objects in software.','A book, for example, has information such as a title and a price. Thinking about which information belongs together helped me understand the difference between a class and an individual object.','','','#ffcf94','#724d35','<path d="M150 36Q115 10 61 20V91Q110 81 150 108Q190 81 239 91V20Q185 10 150 36V108M78 40Q100 35 130 48M78 57Q100 52 130 65M222 40Q200 35 170 48M222 57Q200 52 170 65"/>']
]
const $=s=>document.querySelector(s),dialog=$('dialog')
projects.forEach(([title,tags,blurb,method,result,file,alt,ink,bg,art])=>{
 const card=document.createElement('article')
 card.style.cssText='--ink:'+ink+';--bg:'+bg
 card.innerHTML=`<div class="cover"><svg aria-hidden="true" viewBox="0 0 300 120">${art}</svg></div><div class="info"><small>${tags}</small><h3>${title}</h3><p>${blurb}</p><button aria-label="View details for ${title}">View details</button></div>`
 card.querySelector('button').onclick=()=>{
 $('#title').textContent=title
 $('#detail').innerHTML=`<p>${method}</p><p>${result}</p>`+(file?`<img src="${file}.png" alt="${alt}">`:'')
 dialog.showModal();dialog.scrollTop=0
 }
 $('#cards').append(card)
})
$('.close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog&&e.clientX<dialog.getBoundingClientRect().left)dialog.close()}
const menu=$('#menu'),nav=$('nav')
function toggle(open){menu.setAttribute('aria-expanded',open);nav.classList.toggle('open',open)}
menu.onclick=()=>toggle(!nav.classList.contains('open'))
document.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>toggle(false)))
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})
function highlight(){
 let current='home'
 for(const id of ['projects','about','skills','contact'])if($('#'+id).getBoundingClientRect().top<innerHeight*.4)current=id
 if(location.hash==='#about'&&current==='skills')current='about'
 nav.querySelectorAll('a').forEach(a=>a.classList.toggle('active',a.hash==='#'+current))
}
addEventListener('scroll',highlight);addEventListener('hashchange',highlight);highlight()
