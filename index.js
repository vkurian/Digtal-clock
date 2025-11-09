const hour = document.querySelector(".hh");

const min= document.querySelector(".mm")


const sec= document.querySelector(".ss")



/*function main(){
 
hour.textContent=h;
min.textContent=m; 
sec.textContent=s

}*/

setInterval(function(){

const d=new Date();

const h=d.getHours();
const m=d.getMinutes();
const s= d.getSeconds();
    
hour.textContent=h;
min.textContent=m; 
sec.textContent=s


},1000)

 
 



