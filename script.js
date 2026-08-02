document.addEventListener("DOMContentLoaded", ()=>{
    const input=document.getElementById("f1");
    const btn=document.getElementById("btn");
    const  list=document.getElementById("lis");

    btn.addEventListener("click",()=>{
        const task=input.value.trim();
        const li=document.createElement("li");
        li.textContent=task;
        li.addEventListener("click", () => {
      li.classList.toggle("completed");
    });
    const delbtn=document.createElement("button");
    delbtn.textContent="Delete";
    delbtn.addEventListener("click",(e)=>{
        e.stopPropagation();
        li.remove();
    });
    li.appendChild(delbtn);
    list.appendChild(li);
      input.value="";
    });
});
