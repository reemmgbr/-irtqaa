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







      document.addEventListener('DOMContentLoaded', function() {
        document.querySelectorAll('.mySwiper').forEach(function(container) {
          new Swiper(container, {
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
              el: '.swiper-pagination',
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
        });

        // Scroll reveal animations
        var selectors = ['.section-title','.bg-box','.card-custom','.box-style','.box-style2','.promise-text','.btn2'];
        var elements = [];
        selectors.forEach(function(sel) {
          var nodes = document.querySelectorAll(sel);
          for (var i = 0; i < nodes.length; i++) {
            elements.push(nodes[i]);
          }
        });
        for (var j = 0; j < elements.length; j++) {
          elements[j].classList.add('reveal');
        }

        var io = new IntersectionObserver(function(entries) {
          entries.forEach(function(entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              io.unobserve(entry.target);
            }
          });
        }, { threshold: 0.15 });

        for (var k = 0; k < elements.length; k++) {
          io.observe(elements[k]);
        }
      });
