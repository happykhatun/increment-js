let demo = document.querySelectorAll(".demo")
let arr = Array.from(demo)
arr.map((item)=>{
    let count = 0
    let target = Number(item.getAttribute("data-target"));
    function myTimer(){
        count++
        item.innerHTML = count;
        if(count === target){
            clearInterval(increment)
        }
    }
    let increment = setInterval(myTimer,50)
})