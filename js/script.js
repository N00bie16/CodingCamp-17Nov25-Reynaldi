const header = document.querySelector("header");
let setTime = 0;

function showNavbar() {
  if(window.scrollY < 50){
    header.classList.remove("hidden");
    return;
  }
  
  clearTimeout(setTime);
      header.classList.remove("hidden");
    setTime = setTimeout(() => {
      if(window.scrollY > 50){
        header.classList.add("hidden");
      }
    }, 1000);
};

  window.addEventListener("scroll", () => {
    showNavbar();
    
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });

  window.addEventListener("mousemove", () => {
        showNavbar();
  });