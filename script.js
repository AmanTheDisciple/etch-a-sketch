

let gridsize=0;

const btn=document.querySelector("button");
const grid=document.querySelector(".grid");

btn.addEventListener("click",()=>{
    gridsize=prompt("Enter preferred grid size");
    grid.replaceChildren();
    for(let i=0;i<(gridsize);i++){
        let row=document.createElement("div");
        row.classList.add("row");
        for(let i=0;i<(gridsize);i++){
            let div=document.createElement("div");
            div.classList.add("box");
            row.appendChild(div);
        }
        grid.appendChild(row);
    }
    grid.addEventListener("mouseover",(e)=>{
        // console.log(e.target);
        e.target.style.backgroundColor=`rgb(${Math.random()*255},${Math.random()*255},${Math.random()*255})`;
        // console.log(e.target.style.backgroundColor);
    })
})

