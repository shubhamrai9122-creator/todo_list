const btn=document.getElementById("b1");
let randomnum =()=>{
    return Math.floor(Math.random()* 256);
};
let changecolor = () =>{
   let color=`rgb(${randomnum()},${randomnum()},${randomnum()})`;
   document.body.style.backgroundColor=color;
};
btn.addEventListener("click",changecolor);
window.addEventListener("load",changecolor);