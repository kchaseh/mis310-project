

function generateAllCards() {

    fetch("mods.json")
    .then(response => response.json())
    .then(mods => {
        for (let i = 0; i < mods.length; i++) {
            /*creating the elements*/
            const li1 = document.createElement("li");
            const a1 = document.createElement("a")
            const img1 = document.createElement("img");
            const p1 = document.createElement("p");
            const p2 = document.createElement("p");
            const p3 = document.createElement("p");
            /*adding ids to elements*/
            li1.setAttribute("id", "li." + i)
            a1.setAttribute("id", "a." + i);
            img1.setAttribute("id", "img." + i)
            p1.setAttribute("id", "p1." + i);
            p2.setAttribute("id", "p2." + i);
            p3.setAttribute("id", "p3." + i);
            li1.setAttribute("class", "listCardClassLi")

            li1.modTags = mods[i].tags;

            const ulElement = document.getElementById("modCardsUl");
            ulElement.appendChild(li1);
            li1.appendChild(a1);
            a1.appendChild(img1);
            a1.appendChild(p1);
            a1.appendChild(p2);
            a1.appendChild(p3);
            /*pulling mod information from json and adding them*/

            a1.setAttribute('href', mods[i].url);
            img1.setAttribute('src', mods[i].Image)
            p1.append(mods[i].Title)
            p2.append("By: " + mods[i].Creator)
            p3.append(mods[i].Description)
        }
    })



}
function filterMods() {
    const selectedCategory = document.getElementById("categoryFilter").value;
    const cards = document.querySelectorAll("#modCardsUl .listCardClassLi");

    for (let i = 0; i < cards.length; i++) {
        const tags = cards[i].modTags;

        if (selectedCategory === "All" || tags.includes(selectedCategory)) {
            cards[i].style.display = "";
        } else {
            cards[i].style.display = "none";
        }
    }
}

document.getElementById("categoryFilter").addEventListener("change", filterMods);
window.addEventListener('DOMContentLoaded', generateAllCards)
