let factIndex = 0;
let isCelebrating = false;

const toCelebrate = cities.find(function (c) {
    return getMidnight(c) > Date.now();
});
const start = toCelebrate || cities[0];

const done = cities.filter(function(c){
    return getMidnight(c) <= Date.now();
}).map(function(c){
    return c.name;
});

let currentIndex = cities.indexOf(start);
let currentCity = cities[currentIndex];
const nextBtn = document.getElementById("next-btn");

function showCity(city){
    document.getElementById("city-name").textContent = city.name;
    document.getElementById("country-name").textContent = city.country;
    const background = document.getElementById("bg");
    const pic = document.getElementById("flag");
    pic.src = "https://flagcdn.com/w80/" + city.flag + ".png";
    background.style.backgroundImage = "url('"+ city.image +"')";
}
showCity(currentCity);

function showFact(city){
    document.getElementById("fact-text").textContent = city.facts[factIndex];
}
showFact(currentCity);

setInterval(function(){
    factIndex = (factIndex + 1) % currentCity.facts.length;
    showFact(currentCity);
}, 6000);

function formatTime(ms){
    const totalSeconds = Math.floor(ms / 1000);
    const hours   = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return String(hours).padStart(2, "0") + ":" + String(minutes).padStart(2, "0") + ":" + String(seconds).padStart(2, "0");
}   
function getMidnight(city){
    return Date.UTC(2027, 0, 1, 0 - city.utcOffset);
}

function tick(){
    const msLeft = getMidnight(currentCity) - Date.now();
    if (msLeft  <= 0 && !isCelebrating && !done.includes(currentCity.name)){
        done.push(currentCity.name);
        celebrate();
    }
    document.getElementById("countdown").textContent = formatTime(Math.max(0, msLeft));
}
tick();
setInterval(tick, 1000);

function goToNextCity(){
    currentIndex = (currentIndex + 1) % cities.length;
    currentCity =  cities[currentIndex];
    factIndex = 0;
    showCity(currentCity);
    showFact(currentCity);
}
nextBtn.addEventListener("click", goToNextCity);


function celebrate(){
    if (isCelebrating) return;
    isCelebrating = true;

    const celebration = document.getElementById("celebration");
    celebration.classList.remove("hidden");

    const celebrateId = setInterval(function(){
        confetti({
        particleCount: 100,   
        spread: 70,          
        origin: { y: 0.6 },
        zIndex: 100
        });
    }, 500);

    setTimeout(function(){
        clearInterval(celebrateId);
    }, 5000);

    setTimeout(function(){
        celebration.classList.add("hidden");
        goToNextCity();
        isCelebrating = false;
    },6000);
}
const testBtn = document.getElementById("test-btn");
testBtn.addEventListener("click", celebrate);
