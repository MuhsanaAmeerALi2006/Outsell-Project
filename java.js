// $(document).ready(function () {
//   $(".card-carousel").slick({
//     infinite: true,
//     slidesToShow: 1,
//     slidesToScroll: 1,
//     accessibility: true,
//     dots: true,
//   });
// });
let counts = setInterval(updated);
let upto = 0;
function updated() {
  let count = document.getElementById("counter");
  count.innerHTML = ++upto;
  if (upto === 500) {
    clearInterval(counts);
  }
}

let counts2 = setInterval(updated2);
let upto2 = 0;
function updated2() {
  let count2 = document.getElementById("followers");
  count2.innerHTML = ++upto2;
  if (upto2 === 1200) {
    clearInterval(counts2);
  }
}  
let counts3 = setInterval(updated3);
let upto3 = 0;
function updated3() {
  let count3 = document.getElementById("members");
  count3.innerHTML = ++upto3;
  if (upto3 === 1400) {
    clearInterval(counts3);
  }
}  

let counts4 = setInterval(updated4);
let upto4 = 0;
function updated4() {
  let count4 = document.getElementById("following");
  count4.innerHTML = ++upto4;
  if (upto4 === 1500) {
    clearInterval(counts4);
  }
}  

$('.card-carousel').slick({
  dots: true,
  infinite: false,
  speed: 300,
  slidesToShow: 2,
  slidesToScroll: 1,
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 1,
        infinite: true,
        dots: true
      }
    },
    {
      breakpoint: 600,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
      }
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
      }
    }
    // You can unslick at a given breakpoint now by adding:
    // settings: "unslick"
    // instead of a settings object
  ]
});