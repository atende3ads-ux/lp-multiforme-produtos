'use strict';
const cards=[...document.querySelectorAll('.product')];
const filters=[...document.querySelectorAll('[data-filter]')];
window.dataLayer=window.dataLayer||[];
function track(event,detail={}){window.dataLayer.push({event,...detail});}
function filterProducts(category){filters.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===category)));let count=0;cards.forEach(card=>{card.hidden=category!=='Todos'&&card.dataset.category!==category;if(!card.hidden)count++;});document.getElementById('results').textContent=count+(count===1?' produto exibido':' produtos exibidos');}
filters.forEach(b=>b.addEventListener('click',()=>{filterProducts(b.dataset.filter);track('product_filter',{product_category:b.dataset.filter});}));
document.querySelectorAll('[data-product]').forEach(el=>el.addEventListener('click',e=>{e.preventDefault();track('quote_intent',{product_name:el.dataset.product});document.getElementById('cotacao').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}));
document.querySelectorAll('.product-nav a').forEach(el=>el.addEventListener('click',()=>filterProducts('Todos')));
document.querySelectorAll('[data-whatsapp]').forEach(el=>el.addEventListener('click',()=>track('whatsapp_click',{placement:el.dataset.whatsapp})));
// Preserve campaign attribution locally in memory. Personal details are never sent to dataLayer.
const params=new URLSearchParams(location.search);const attribution={};['utm_source','utm_medium','utm_campaign','utm_content','utm_term','gclid','gbraid','wbraid'].forEach(k=>{if(params.has(k))attribution[k]=params.get(k).slice(0,250);});


// Review anonymized customer screenshots without exposing original attachments.
const testimonialTrack=document.getElementById('testimonialTrack');
function moveTestimonials(direction){const card=testimonialTrack.querySelector('.testimonial-card');testimonialTrack.scrollBy({left:direction*(card.getBoundingClientRect().width+parseFloat(getComputedStyle(testimonialTrack).gap)),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}
document.getElementById('testimonialsPrev').addEventListener('click',()=>moveTestimonials(-1));
document.getElementById('testimonialsNext').addEventListener('click',()=>moveTestimonials(1));
const testimonialDialog=document.getElementById('testimonialDialog');let testimonialOpener;
document.querySelectorAll('[data-testimonial]').forEach(button=>button.addEventListener('click',()=>{testimonialOpener=button;document.getElementById('testimonialFullImage').src='assets/testimonial-'+button.dataset.testimonial+'.png';testimonialDialog.showModal();}));
document.getElementById('closeTestimonial').addEventListener('click',()=>testimonialDialog.close());
testimonialDialog.addEventListener('click',e=>{if(e.target===testimonialDialog){const box=testimonialDialog.getBoundingClientRect();if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)testimonialDialog.close();}});
testimonialDialog.addEventListener('close',()=>{if(testimonialOpener)testimonialOpener.focus({preventScroll:true});});

// Formulário Bitrix24: todo envio concluído leva para a página de obrigado.
window.addEventListener('b24:form:send:success',()=>{track('form_submit',{form:'bitrix24'});location.href='obrigado/';});
