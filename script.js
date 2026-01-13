var slideIndex = 0

carousel()

function carousel(){
  var x = document.getElementsByClassName("mySlides")
    var i

  for(i=0; i<x.length; i++){
    x[i].style.display= "none"
  }


  slideIndex ++
  if (slideIndex > x.length){
    slideIndex = 1
  }

  x[slideIndex-1].style.display="block"
  setTimeout(carousel, 5000)
}

let exitDropdown= document.querySelector(".fas fa-times")
let dropdown= document.querySelector(".dropdownContent")
exitDropdown.onclick= closeDropdown()

function closeDropdown(){
  dropdown.style.display= "none"
}

let dropdownMenu= document.querySelector(".dropdownMenu")
dropdownMenu.onclick= openDropdown()

function openDropdown(){
  dropdown.style.display= "block"
}



