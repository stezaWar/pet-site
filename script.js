var pets=[
{id:1,n:"Барсик",t:"Кошки",b:"Британская",a:"2 года",e:"🐱",d:"Спокойный, привык к лотку, любит окно."},
{id:2,n:"Рекс",t:"Собаки",b:"Овчарка",a:"3 года",e:"🐕",d:"Активный, знает команды, нужен просторный двор."},
{id:3,n:"Мурка",t:"Кошки",b:"Дворовая",a:"1 год",e:"🐈",d:"Ласковая, стерилизована, ладит с детьми."},
{id:4,n:"Бони",t:"Собаки",b:"Бигль",a:"6 мес.",e:"🐶",d:"Щенок, привит, любит гулять."},
{id:5,n:"Пушок",t:"Грызуны",b:"Хомяк",a:"4 мес.",e:"🐹",d:"Подвижный, нужна клетка с колесом."},
{id:6,n:"Кеша",t:"Птицы",b:"Волнистый попугай",a:"1 год",e:"🦜",d:"Повторяет несколько слов."},
{id:7,n:"Снежок",t:"Грызуны",b:"Кролик",a:"8 мес.",e:"🐰",d:"Спокойный, приучен к рукам."},
{id:8,n:"Луна",t:"Кошки",b:"Сиамская",a:"4 года",e:"😺",d:"Привязана к хозяину, нужна тихая семья."}
];
var type="Все",term="",cur=null,onlyFav=false;
var KEY="lapadom_favs";
function loadFavs(){try{var a=JSON.parse(localStorage.getItem(KEY)||"[]");return Array.isArray(a)?a.filter(function(x){return typeof x==="number"}):[]}catch(e){return[]}}
function saveFavs(){try{localStorage.setItem(KEY,JSON.stringify(favs))}catch(e){}}
var favs=loadFavs();
function isFav(id){return favs.indexOf(id)>-1}
function toggleFav(id){var i=favs.indexOf(id);if(i>-1)favs.splice(i,1);else favs.push(id);saveFavs()}
function favLabel(id){return isFav(id)?"♥ В избранном":"♡ В избранное"}
var types=["Все","Кошки","Собаки","Грызуны","Птицы"];
var $=function(i){return document.getElementById(i)};
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}

function chips(){
$("chips").innerHTML=types.map(function(x){return '<button class="chip" aria-pressed="'+(x===type)+'" data-t="'+x+'">'+x+'</button>'}).join(" ");
}
function render(){
var r=pets.filter(function(p){
return (type==="Все"||p.t===type)&&(!onlyFav||isFav(p.id))&&(p.n+" "+p.b).toLowerCase().indexOf(term)>-1});
$("list").innerHTML=r.map(function(p){
return '<div class="card"><button class="fav" data-f="'+p.id+'" aria-pressed="'+isFav(p.id)+'" aria-label="Избранное: '+p.n+'">'+(isFav(p.id)?"♥":"♡")+'</button><div class="pic">'+p.e+'</div><h3>'+p.n+'</h3><div class="meta">'+p.b+' · '+p.a+'</div><button class="btn alt" data-d="'+p.id+'">Подробнее</button></div>'}).join("");
$("none").textContent=onlyFav&&!favs.length?"В избранном пока пусто. Нажмите ♡ на карточке питомца.":"Ничего не найдено. Измените поиск или фильтр.";
$("none").hidden=r.length>0;
var fb=$("favbtn");fb.setAttribute("aria-pressed",onlyFav);fb.textContent="♥ Избранное ("+favs.length+")";
}
function openModal(html){$("view").innerHTML=html;$("ov").classList.add("on")}
function closeModal(){$("ov").classList.remove("on")}
function details(id){
cur=pets.filter(function(p){return p.id===id})[0];
openModal('<div class="pic">'+cur.e+'</div><h2 id="mt">'+cur.n+'</h2><p class="meta">'+cur.t+' · '+cur.b+' · '+cur.a+'</p><p>'+cur.d+'</p><div class="row"><button class="btn" id="go">Оставить заявку</button><button class="btn alt" id="favm">'+favLabel(cur.id)+'</button><button class="btn alt" id="x">Закрыть</button></div>');
}
function form(){
openModal('<h2 id="mt">Заявка на '+cur.n+'</h2><label for="fn">Ваше имя</label><input id="fn"><div class="err" id="e1"></div><label for="fp">Телефон</label><input id="fp" type="tel" placeholder="+7 ..."><div class="err" id="e2"></div><label for="fc">Комментарий</label><textarea id="fc" rows="3"></textarea><div class="row"><button class="btn" id="send">Отправить</button><button class="btn alt" id="x">Отмена</button></div>');
}
function send(){
var n=$("fn").value.trim(),p=$("fp").value.trim(),ok=true;
$("e1").textContent=n.length<2?(ok=false,"Введите имя (минимум 2 символа)"):"";
$("e2").textContent=p.replace(/\D/g,"").length<10?(ok=false,"Введите телефон (минимум 10 цифр)"):"";
if(!ok)return;
openModal('<h2 id="mt">Заявка принята ✅</h2><p>Спасибо, '+esc(n)+'! Мы свяжемся с вами по поводу питомца «'+cur.n+'».</p><div class="row"><button class="btn" id="x">Готово</button></div>');
}
document.addEventListener("click",function(e){
var t=e.target;
if(t.dataset.t){type=t.dataset.t;chips();render()}
else if(t.dataset.d){details(+t.dataset.d)}
else if(t.dataset.f){toggleFav(+t.dataset.f);render()}
else if(t.id==="favbtn"){onlyFav=!onlyFav;render()}
else if(t.id==="favm"){toggleFav(cur.id);t.textContent=favLabel(cur.id);render()}
else if(t.id==="go"){form()}
else if(t.id==="send"){send()}
else if(t.id==="x"||t.id==="ov"){closeModal()}
});
$("q").addEventListener("input",function(e){term=e.target.value.trim().toLowerCase();render()});
chips();render();
