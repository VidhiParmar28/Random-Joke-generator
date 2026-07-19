let div = document.getElementById("container");
let btn = document.getElementById("btn");
let URL = "https://official-joke-api.appspot.com/random_joke";


let getJoke = async () =>{
   let  jokeresponse = await fetch(URL);
//    console.log(jokeresponse);
   let finaljokes = await jokeresponse.json();
//    console.log(finaljokes);
   
//    finaljokes.message.forEach((joke)=>{
//     div.innerHTML = joke;
//    });
div.innerHTML = finaljokes.setup + "<br>" + finaljokes.punchline;
} 



btn.addEventListener("click",()=>{
    getJoke();
})
