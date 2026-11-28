"use strict";
let avatar = document.getElementById("avatar");
let name = document.getElementById("name");
let description = document.getElementById("description");
let toggleBtn = document.getElementById("toggle-btn");

toggleBtn.addEventListener("click", function() {
/*
name.textContent = "Gd Cube";  
description.textContent = "Cube 459";
avatar.src = "https://i.redd.it/40r81qb600cd1.jpeg";
document.body.classList.remove("hero");
document.body.classList.add("villain");
*/
let isHero = document.body.classList.contains("hero");

if (isHero) {
    document.body.classList.replace("hero" , "villain")
    name.textContent = "Cube 459";  
    description.textContent = "Impostor gooner cube";
    avatar.src = "https://i.redd.it/40r81qb600cd1.jpeg";
} else {
    document.body.classList.replace("villain" , "hero")
    name.textContent = "Cube 002";  
    description.textContent = "best cube oat";
    avatar.src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPliLla_CHv2UUzbOJJEP6njjBJp0_SBLiimSmaJd5Jw&s=10";
}
});
    