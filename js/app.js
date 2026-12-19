const bg = document.getElementById("bg");
bg.style.backgroundImage = "url('images/manila-skyline.jpg')";

const midnightTime = Date.UTC(2027, 0, 1, 0 - 8);

function formatTime(ms){
    const totalSeconds = Math.floor(ms / 1000);
    const hours   = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return String(hours).padStart(2, "0") + ":" + String(minutes).padStart(2, "0") + ":" + String(seconds).padStart(2, "0");
}   

function tick(){
    const msLeft = midnightTime - Date.now();
    document.getElementById("countdown").textContent = formatTime(msLeft);

}
tick();
setInterval(tick, 1000);