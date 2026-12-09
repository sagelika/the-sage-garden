const modalBusiness = document.getElementById("modalLeft");
const modalSplits = document.getElementById("modalMiddle");
const modalFrench = document.getElementById("modalRight");
const leftBtn = document.getElementById("left-side-button");
const middleBtn = document.getElementById("middle-button");
const rightBtn = document.getElementById("right-side-button");
const infoBtn = document.getElementById("info-button");
const popup = document.getElementById("welcome-overlay");
const backBtn = document.querySelector(".back");

var currPage = null;

async function loadPost(page, file) {

    const response = await fetch("posts/" + file);

    const markdown = await response.text();

    page.innerHTML =
        marked.parse(markdown);

}
popup.classList.remove("hidden");

fetch("posts/welcome-box-text.md")
    .then(response => response.text())
    .then(markdown => {
        document.getElementById("welcome-box-text").innerHTML = marked.parse(markdown);
    });

//info/welcome popup
document.getElementById("continue-btn")
    .addEventListener("click", () => {
        popup.classList.add("hidden");
    });
infoBtn.addEventListener("click", () => {
  popup.classList.remove("hidden");
});  


// Open Business Blog modal
leftBtn.addEventListener("click", () => {
  modalBusiness.classList.add("show");
  currPage = document.getElementById("business-home");
  fetch("posts/lucrative-business/lucrative-business-home.md")
    .then(response => response.text())
    .then(markdown => {
        document.getElementById("business-home").innerHTML = marked.parse(markdown);
    });
});

middleBtn.addEventListener("click", () => {
  modalSplits.classList.add("show");
  currPage = document.getElementById("splits-home");
  fetch("posts/splits/splits-home.md")
    .then(response => response.text())
    .then(markdown => {
        document.getElementById("splits-home").innerHTML = marked.parse(markdown);
    });
});

rightBtn.addEventListener("click", () => {
  modalFrench.classList.add("show");
  currPage = document.getElementById("french-home");
  fetch("posts/french/french-home.md")
    .then(response => response.text())
    .then(markdown => {
        document.getElementById("french-home").innerHTML = marked.parse(markdown);
    });
});
// fetch("posts/splits/splits-home.md")
//     .then(response => response.text())
//     .then(markdown => {
//         document.getElementById("splits-home").innerHTML = marked.parse(markdown);
//     });

// fetch("posts/french/french-home.md")
//     .then(response => response.text())
//     .then(markdown => {
//         document.getElementById("french-home").innerHTML = marked.parse(markdown);
//     });

// middleBtn.addEventListener("click", () => {
//   modalSplits.classList.add("show");
//   currPage = document.getElementById("splits-home");
// });

// rightBtn.addEventListener("click", () => {
//   modalFrench.classList.add("show");
//   currPage = document.getElementById("french-home");
// });

// Close modal when clicking the X
backBtn.addEventListener("click", () => {
  // modal.classList.remove("show");
  console.log("backbuttonpressed");
});

// Close modal when clicking outside the content
modalBusiness.addEventListener("click", (event) => {
  if (event.target === modalBusiness) {
    modalBusiness.classList.remove("show");
    currPage = null;
  }
});
modalSplits.addEventListener("click", (event) => {
  if (event.target === modalSplits) {
    modalSplits.classList.remove("show");
    currPage = null;
  }
});
modalFrench.addEventListener("click", (event) => {
  if (event.target === modalFrench) {
    modalFrench.classList.remove("show");
    currPage = null;
  }
});

//posts

//changes text when link is clicked
modalBusiness.addEventListener("click", (event) => {
    if (event.target.tagName === "A") {
        event.preventDefault();
        loadPost(currPage, event.target.getAttribute("href"));
    }
});
modalSplits.addEventListener("click", (event) => {
    if (event.target.tagName === "A") {
        event.preventDefault();
        loadPost(currPage, event.target.getAttribute("href"));
    }
});
modalFrench.addEventListener("click", (event) => {
    if (event.target.tagName === "A") {
        event.preventDefault();
        loadPost(currPage, event.target.getAttribute("href"));
    }
});
    
// document.addEventListener("click", (event) => {
//     if (event.target.tagName === "A") {
//         event.preventDefault();
//         loadPost(event.target.getAttribute("href"));
//     }
// });