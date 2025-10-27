const hrsEl = document.getElementById("hrs");
const minsEl = document.getElementById("mins");
const secsEl = document.getElementById("secs");

setInterval(() => {
    updateTime();
}, 1000);

function updateTime() {
    let currentTime =
        (new Date().getTime() + 7 * 1000 * 60 * 60) % (1000 * 60 * 60 * 24);
    let hrs = Math.floor(currentTime / (1000 * 60 * 60));
    let mins = Math.floor((currentTime % (1000 * 60 * 60)) / (1000 * 60));
    let secs = Math.floor(
        ((currentTime % (1000 * 60 * 60)) % (1000 * 60)) / 1000
    );
    hrsEl.innerHTML = hrs.toString().padStart(2,"0");
    minsEl.innerHTML = mins.toString().padStart(2,"0");
    secsEl.innerHTML = secs.toString().padStart(2,"0");
}
updateTime();
