(function(){
var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(rm||!('IntersectionObserver' in window))return;
var els=document.querySelectorAll('section>h2,section>.lead,.box,.proj,.tl li,.scroll');
els.forEach(function(e){
e.classList.add('rv');
var i=Array.prototype.indexOf.call(e.parentElement.children,e);
e.style.setProperty('--d',Math.min(i,6)*80+'ms');
});
var io=new IntersectionObserver(function(es){
es.forEach(function(x){
if(!x.isIntersecting)return;
var el=x.target;el.classList.add('on');io.unobserve(el);
el.addEventListener('transitionend',function(){el.classList.remove('rv','on');el.style.removeProperty('--d')},{once:true});
});
},{threshold:.12});
els.forEach(function(e){io.observe(e)});
})();
