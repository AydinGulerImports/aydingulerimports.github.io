
const stack = document.getElementById("merchStack");

function rotateStack() {
    const images = stack.querySelectorAll("img");

    if (images.length <= 1) return;

    const firstImage = images[0];

    firstImage.classList.add("leaving");

    setTimeout(() => {
        firstImage.classList.remove("leaving");
        stack.appendChild(firstImage);
    }, 800);
}

// Change image every 3.5 seconds
setInterval(rotateStack, 3000);
