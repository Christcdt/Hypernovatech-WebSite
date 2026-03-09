let prevScrollpos = window.pageYOffset;
window.onscroll = function() {
  let currentScrollPos = window.pageYOffset;
  if (prevScrollpos > currentScrollPos) {
    document.querySelector(".headnav2").classList.remove("hide");
    // Navbar Visible
  } else {
    document.querySelector(".headnav2").classList.add("hide");
    // Navbar Cacher
  }

  if (prevScrollpos > currentScrollPos) {
    document.querySelector("#myImage1").classList.remove("hide");
    // Image Visible
  } else {
    document.querySelector("#myImage1").classList.add("hide");
    // Image Cacher
  }  
  prevScrollpos = currentScrollPos;
};

let noms = ["slide-dot-1","slide-dot-2","slide-dot-3"];
let index = 0;

function clickinput() {
  if (index >= noms.length) {
    index = 0;
  }
  document.getElementById(noms[index]).checked = true;
  index++;
}

setInterval(clickinput, 5000);

