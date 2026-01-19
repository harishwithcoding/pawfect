let navI = document.querySelector(".hidden");
let sm_links = document.querySelector('.sm_links')
let queI = document.querySelectorAll(".que i")
let queP = document.querySelectorAll(".question p")


let newQueP = [...queP];


let a = 0;
navI.addEventListener("click", () => {

    if (a === 0) {
        navI.innerHTML = `<i class="ri-close-line"></i>`;
        sm_links.style.display = "block"
        a = 1;
    }
    else if (a === 1) {
        navI.innerHTML = `<i class="ri-menu-4-line"></i>`;
        sm_links.style.display = "none"
        a = 0;
    }


})

queI.forEach((e, idx) => {
    let i = 0
    e.addEventListener("click", () => {
        if (i === 0) {
            e.style.rotate = "45deg"
            newQueP.map((e) => {
                return e
            })
            newQueP[idx].style.display = 'none'
            i = 1
        }
        else if (i === 1) {
            e.style.rotate = "0deg"
            newQueP[idx].style.display = 'block'

            i = 0
        }
    })

})