const changeBackground = function() {
    const target = document.querySelector("html")
    console.log(target.style.backgroundImage)
    if (target.classList.contains("__isOtherBackground")) {
        target.classList.remove("__isOtherBackground")
    } else {
        target.classList.add("__isOtherBackground")
    }
}