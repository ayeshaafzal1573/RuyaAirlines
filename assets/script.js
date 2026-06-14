var featurecards = [
    {
        fname: "Australia",
        fimg: "Assets/Images/australia.jfif"
    },
    {
        fname: "Bangladesh",
        fimg: "Assets/Images/bangladesh.jfif"
    },
    {
        fname: "Canada",
        fimg: "Assets/Images/canada.jpg"
    },
    {
        fname: "Denmark",
        fimg: "Assets/Images/denmark.jfif"
    },
    {
        fname: "Dubai",
        fimg: "Assets/Images/dubai.jpg"
    },
    {
        fname: "Egypt",
        fimg: "Assets/Images/egypt.jpg"
    },
    {
        fname: "France",
        fimg: "Assets/Images/france.jpg"
    },
    {
        fname: "Germany",
        fimg: "Assets/Images/germany.jfif"
    },
    {
        fname: "Indonesia",
        fimg: "Assets/Images/indonesia.jpg"
    },
    {
        fname: "Japan",
        fimg: "Assets/Images/japan.jpg"
    },
    {
        fname: "London",
        fimg: "Assets/Images/london.jpg"
    },
    {
        fname: "Maldives",
        fimg: "Assets/Images/maldives.jpg"
    },
    {
        fname: "Norway",
        fimg: "Assets/Images/norway.jpg"
    },
    {
        fname: "Turkey",
        fimg: "Assets/Images/turkey.jpeg"
    },
    {
        fname: "Mecca",
        fimg: "Assets/Images/saudia.jpg"
    },
    {
        fname: "Switzerland",
        fimg: "Assets/Images/switzerland.jpg"
    },




];

if (document.querySelector("#flycards")) {
    for (var i = 0; i < featurecards.length; i++) {
        document.querySelector("#flycards .row").innerHTML +=
            `
            <div class="flycard ">
                
            <img src="${featurecards[i].fimg}" alt="Feature Destinations" class="flycardimg">
            <p class="flylink">${featurecards[i].fname}</p>
            <button class="flybutton"><a href="tickets.html" >BOOK NOW</a></button>
            </div>`;
    }
}
// FAQ
const items = document.querySelectorAll('.accordion button');
function toggleAccordion() {
    const itemToggle = this.getAttribute('aria-expanded');
    for (i = 0; i < items.length; i++) {
        items[i].setAttribute('aria-expanded', 'false');
    }
    if (itemToggle == 'false') {
        this.setAttribute('aria-expanded', 'true');
    }
}
items.forEach((item) => item.addEventListener('click', toggleAccordion));

