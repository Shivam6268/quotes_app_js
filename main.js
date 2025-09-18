let button = document.querySelector('button')
let h1 = document.querySelector('h1')
let p = document.querySelector('p')
let span = document.querySelector('span')


const color1 = [ "#DEB887", "#6bd42aff", "#FF7F50", "#556B2F", "#9932CC", "#FF1493" ]
const color2 = [  "#FF1493", "#DEB887", "#6bd42aff", "#FF7F50", "#556B2F", "#9932CC", ]


const fetchQuote = async () => {
    
    const response = await fetch('https://dummyjson.com/quotes/random')
    const data = await response.json()
    let randomNumber = (Math.random()*5).toFixed(0);
    h1.innerText = data.quote
     h1.style.background = `linear-gradient( ${color1[randomNumber]}, ${color2[randomNumber]})`;
    h1.style.webkitBackgroundClip = "text";
    h1.style.webkitTextFillColor = "transparent";
     
    p.innerText = data.author
     p.style.background = `linear-gradient( ${color1[randomNumber]}, ${color2[randomNumber]})`;
    p.style.webkitBackgroundClip = "text";
    p.style.webkitTextFillColor = "transparent";


    button.style.backgroundImage = `linear-gradient( to right, ${color2[randomNumber]}, ${color1[randomNumber]})`


}


button.addEventListener("click", fetchQuote)

fetchQuote()

let count = 10

setInterval (()=>{
    if(count === 0){
        count = 10
    }
    if(count <= 5){
        span.style.color = "red"
        span.style.border = " 5px solid red"
    }
    else{
        span.style.color = "green"
        span.style.border = " 5px solid green"
    }
    

    
    count--
    span.innerText = count
     
    
}, 1000)


setInterval(() => {
    fetchQuote()
}, 10000)