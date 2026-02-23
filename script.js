let inc=document.querySelector('#inc')
let dec=document.querySelector('#de')
let ini=document.querySelector('#ini')
let h1=document.querySelector('h1')
let a=0;
inc.addEventListener("click",function(){
    a++;
    h1.innerHTML=a;
    if(a>=0) h1.style.color='white'
})
de.addEventListener("click",function(){
    a--;
    if(a<0) h1.style.color='red'
    h1.innerHTML=a;
})
ini.addEventListener("click",function(){
    a=0;
    h1.innerHTML=a;
    if(a>=0) h1.style.color='white'
})