function changeText() {

    // Change the paragraph text
    var replaceText = document.getElementsByClassName("mini-text");

    replaceText[0].innerHTML = "Scroll down to explore more!";

    // Hide the up button
    document.getElementById("icon-up").style.display = "none";

    // Show the down button
    document.getElementById("icon-down").style.display = "inline";

    // Smoothly scroll to the Projects section
    document.getElementById("projects").scrollIntoView({
        behavior: "smooth"
    });

}
var btnLike = document.querySelector('#green')
var btnDislike = document.querySelector('#red')

btnLike.onclick = likeColor
btnDislike.onclick = dislikeColor

function likeColor() {
    if (btnDislike.classList.contains('red')) {
        btnDislike.classList.remove('red')
    }

    this.classList.toggle('green')
}

function dislikeColor() {
    if (btnLike.classList.contains('green')) {
        btnLike.classList.remove('green')
    }

    this.classList.toggle('red')
}