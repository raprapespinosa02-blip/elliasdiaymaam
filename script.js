const mode = document.getElementById("mode");


mode.onclick = function(){

document.body.classList.toggle("dark");


if(document.body.classList.contains("dark")){

mode.innerHTML="☀️";

}

else{

mode.innerHTML="🌙";

}

}