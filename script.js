(function(){
var L=[].slice.call(document.querySelectorAll('.leaf')),n=L.length,i=0,B=document.getElementById('book'),W=document.getElementById('wrap');
function z(){L.forEach(function(l,k){l.style.zIndex=k<i?k+1:n-k})}
function set(){L.forEach(function(l,k){l.classList.toggle('flip',k<i)});B.style.transform=i==0?'translateX(-25%)':i==n?'translateX(25%)':'none'}
function go(d){if(window.__L)return;var t=i+d;if(t<0||t>n)return;var l=L[d>0?i:t];l.style.zIndex=100;i=t;set();setTimeout(z,450)}
function fit(){B.style.fontSize=(B.offsetWidth/66)+'px'}
addEventListener('resize',fit);fit();z();set();
document.getElementById('nx').onclick=function(e){e.stopPropagation();go(1)};
document.getElementById('pv').onclick=function(e){e.stopPropagation();go(-1)};
addEventListener('keydown',function(e){if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1)});
var P=function(){return matchMedia('(orientation:portrait)').matches},sx=null;B.addEventListener('touchstart',function(e){sx=P()?e.touches[0].clientY:e.touches[0].clientX},{passive:true});
B.addEventListener('touchend',function(e){if(sx===null)return;var d=(P()?e.changedTouches[0].clientY:e.changedTouches[0].clientX)-sx;if(d<-40)go(1);else if(d>40)go(-1);sx=null});
B.addEventListener('click',function(e){var r=B.getBoundingClientRect(),f=P()?(e.clientY-r.top)/r.height:(e.clientX-r.left)/r.width;f>.5?go(1):go(-1)});
document.querySelectorAll('.ph[data-src]').forEach(function(b){var im=new Image();im.onload=function(){b.textContent='';b.appendChild(im)};im.src=b.dataset.src});
var ck=document.getElementById('cake');ck.addEventListener('click',function(e){e.stopPropagation();if(ck.classList.contains('out'))return;ck.classList.add('out');document.getElementById('wt').textContent='Wish poori ho, Srishti! Happy birthday!';var c=document.getElementById('cf'),E=['🎉','💖','✨','🎀','🌸','🦋'];for(var k=0;k<40;k++){var sp=document.createElement('span');sp.textContent=E[k%6];sp.style.left=Math.random()*100+'vw';sp.style.animationDelay=Math.random()*1.2+'s';c.appendChild(sp)}});
var h='';'SMTWTFS'.split('').forEach(function(d){h+='<div class="h">'+d+'</div>'});
for(var k=0;k<2;k++)h+='<div></div>';
for(var d=1;d<=31;d++)h+='<div'+(d===6?' class="d"':'')+'>'+d+'</div>';
document.getElementById('cal').innerHTML=h;
})();;
(function(){
var PIN='0612'; // yahan apna 4 digit pin badal sakte ho
var L=document.getElementById('lock'),dots=[].slice.call(document.querySelectorAll('#lkdots i')),cat=document.getElementById('lkcat'),msg=document.getElementById('lkmsg'),D=document.getElementById('lkdots'),v='',busy=false,ENV="images/lock-envelope.png";
document.body.classList.add('locked');window.__L=true;
function draw(){dots.forEach(function(x,k){x.classList.toggle('on',k<v.length)})}
function boom(){var C=['#ff6b8a','#ffb3c1','#ffd166','#fff','#b4475a','#8ecae6','#c8a2ff'],W=innerWidth,H=innerHeight;
 [0,1].forEach(function(side){for(var k=0;k<70;k++){var e=document.createElement('div');e.className='cr';var em=k%9==0;
  if(em){e.textContent=['\uD83C\uDF89','\uD83D\uDC96','\u2728','\uD83C\uDF80'][k%4];e.style.fontSize='22px'}else{e.style.width=(6+Math.random()*7)+'px';e.style.height=(8+Math.random()*10)+'px';e.style.background=C[k%C.length];e.style.borderRadius=k%3?'2px':'50%'}
  e.style.left=(side?W:0)+'px';e.style.top=H+'px';document.body.appendChild(e);
  var dx=(side?-1:1)*(W*(.15+Math.random()*.7)),up=H*(.35+Math.random()*.6),r=Math.random()*720-360,dn=H*(.1+Math.random()*.3);
  var a=e.animate([{transform:'translate(0,0) rotate(0)',opacity:1},{transform:'translate('+dx*.7+'px,'+(-up)+'px) rotate('+r+'deg)',opacity:1,offset:.45},{transform:'translate('+dx+'px,'+(-up+dn+H*.5)+'px) rotate('+r*2+'deg)',opacity:0}],{duration:1900+Math.random()*1500,delay:Math.random()*250,easing:'cubic-bezier(.2,.7,.3,1)',fill:'forwards'});
  a.onfinish=function(ev){return function(){ev.remove()}}(e)}})}
function check(){if(busy)return;busy=true;
 if(v===PIN){D.classList.add('ok');cat.src=ENV;cat.style.height='clamp(80px,14vh,120px)';msg.textContent='Surprise! Happy birthday, Srishti!';boom();setTimeout(function(){L.classList.add('open');document.body.classList.remove('locked');window.__L=false},1700);setTimeout(function(){L.remove()},2800)}
 else{cat.classList.add('sh');D.classList.add('sh');msg.textContent='Hmm, galat pin. Phir se try karo';setTimeout(function(){cat.classList.remove('sh');D.classList.remove('sh');v='';draw();busy=false},550)}}
function add(k){if(busy)return;if(k==='b'){v=v.slice(0,-1)}else if(k==='e'){if(v.length===4)check();return}else if(v.length<4){v+=k}draw();if(v.length===4)setTimeout(check,180)}
[].slice.call(document.querySelectorAll('.kp button')).forEach(function(b){b.onclick=function(e){e.stopPropagation();add(b.dataset.k||b.textContent)}});
addEventListener('keydown',function(e){if(!window.__L)return;if(/^\d$/.test(e.key))add(e.key);else if(e.key==='Backspace')add('b');else if(e.key==='Enter')add('e')});
})();;
(function(){var m={},k;[].forEach.call(document.querySelectorAll('img.stk[data-k][src]'),function(i){m[i.dataset.k]=i.src});
[].forEach.call(document.querySelectorAll('img.stk[data-k]:not([src])'),function(i){if(m[i.dataset.k])i.src=m[i.dataset.k]});
var ph={};[].forEach.call(document.querySelectorAll('.ph[data-key]'),function(b){ph[b.dataset.key]=b.dataset.src});
[].forEach.call(document.querySelectorAll('.ph[data-use]'),function(b){var u=ph[b.dataset.use];if(u){var im=new Image();im.src=u;im.alt='';b.appendChild(im)}})})();
