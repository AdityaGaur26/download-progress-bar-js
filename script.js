let statusIs = document.querySelector("#status")
let p = document.querySelector("p")
let progress = document.querySelector(".progress-bar")
let percent = document.querySelector("#percent")
let downloadBtn = document.querySelector("#downloadBtn")

let num = 0;
let time = 12;

downloadBtn.addEventListener("click", function () {
    downloadBtn.disabled = true;
    let down = setInterval(function () {
        if (num <= 100) {
            progress.style.width = `${num}%`
            percent.textContent = `${num}%`
            num++
            statusIs.textContent = "Downloading File";
            p.textContent = "Your file start Downloading"
            downloadBtn.textContent = "Downloading"
        }
        else {
            clearInterval(down);
            statusIs.textContent = " Downloaded File";
            p.textContent = "Your file is Downloaded"
            downloadBtn.textContent = "Downloaded"
            progress.style.background = "green"
        }
    }, (time * 1000) / 100)
})