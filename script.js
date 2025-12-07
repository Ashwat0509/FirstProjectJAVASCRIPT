const input=document.getElementById("input");
const button=document.getElementById("button");
const boxContainer=document.getElementById("boxContainer");
const colorinput=document.getElementById("colorinput");
const shape=document.getElementById("shape");
button.addEventListener("click", function(){
    const numberOfBoxes=input.value;
    const backgroundcolor =colorinput.value;
    const shapes=shape.value;
    boxContainer.innerHTML="";
    for(let i=1;i<=numberOfBoxes;i++){
        let box=document.createElement("div");
        box.classList.add("square");
        box.style.backgroundcolor=backgroundcolor;
        //  box.classList.add("shape");
        if (shapes === "square") {
            box.classList.add("square");
        } else if (shapes === "circle") {
            box.classList.add("circle");
        }

        boxContainer.appendChild(box);
    }
});
