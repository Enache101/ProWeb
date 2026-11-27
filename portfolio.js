'use strict';
document.getElementById('showMap').addEventListener('click',function(){
 const frame=document.createElement('iframe');frame.title='Map of Stafford town, United Kingdom';frame.src='https://maps.google.com/maps?q=Stafford%2C%20United%20Kingdom&z=12&output=embed';frame.loading='lazy';frame.referrerPolicy='no-referrer';
 document.getElementById('mapContainer').replaceChildren(frame);this.hidden=true;
});
document.getElementById('sharePortfolio').addEventListener('click',async()=>{
 const status=document.getElementById('shareStatus'),url=new URL('./',location.href).href;
 try{await navigator.clipboard.writeText(url);status.textContent='Portfolio link copied.';}
 catch{status.textContent='Copy this link: '+url;}
});
