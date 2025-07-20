// var swiper = new Swiper(".swiper", {
//   slidesPerView: 1,
//   spaceBetween: 21,
//   loop: true,
//   speed: 1300,
//   autoplay: {
//     delay: 3000,
//     disableOnInteraction: false,
//   },
//   breakpoints: {
//     992: {
//       slidesPerView: 2,
//     },
//   },
//   pagination: {
//     el: ".swiper-pagination",
//     clickable: true,
//     renderBullet: function (index, className) {
//       return '<span class="' + className + '">' + (index + 1) + "</span>";
//     },
//   },
// });







      var swiper = new Swiper(".mySwiper", {
        lazy: true,
        slidesPerView: 1,
        spaceBetween: 10, 
        loop: true,
        speed: 1300,
        autoplay: {
            delay: 3000,
            disableOnInteraction: false,
            },
        pagination: {
          el: ".swiper-pagination",
          clickable: true,
        },
        breakpoints: {
            576: {
                slidesPerView: 1,
                spaceBetween: 0,
            },
          768: {
            slidesPerView: 2,
            spaceBetween: 0,
          },
            992: {
                slidesPerView: 2,
                spaceBetween: 0,
            },
        },
      });
