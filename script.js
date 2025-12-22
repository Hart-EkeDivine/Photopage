$(document).ready(function () {

  /* ==========================
     PRELOADER
  ========================== */
  $("#preloader").fadeOut(600);


  /* ==========================
     SLIDESHOW / HERO ROTATION
  ========================== */
  const slides = $(".slideshow img");
  let currentSlide = 0;

  setInterval(() => {
    slides.eq(currentSlide).removeClass("active");
    currentSlide = (currentSlide + 1) % slides.length;
    slides.eq(currentSlide).addClass("active");
  }, 4000);


  /* ==========================
     GALLERY DATA
  ========================== */
  const images = [
    "img1.jpg",
    "img2.jpg",
    "img3.jpg",
    "img4.jpg",
    "img5.jpg",
    "img6.jpg"
  ];

  const gallery = $("#gallery");

  images.forEach(img => {
    const card = `
      <div class="col-lg-4 col-md-6 mb-4 gallery-card">
        <img src="${img}" class="img-fluid" data-src="${img}">
      </div>
    `;
    gallery.append(card);
  });


  /* ==========================
     IMAGE MODAL (VIEW + DOWNLOAD)
  ========================== */
  $("#gallery").on("click", "img", function () {
    const src = $(this).data("src");
    $("#modalImage").attr("src", src);
    $("#downloadBtn").attr("href", src);
    $("#modal").fadeIn(300);
  });

  $("#modal").on("click", function () {
    $(this).fadeOut(300);
  });


  /* ==========================
     SEARCH FILTER
  ========================== */
  $("#searchInput").on("input", function () {
    const value = $(this).val().toLowerCase();

    $("#gallery img").each(function () {
      const imgSrc = $(this).attr("src").toLowerCase();
      $(this).parent().toggle(imgSrc.includes(value));
    });
  });


  /* ==========================
     DARK MODE TOGGLE
  ========================== */
  $("#darkToggle").on("click", function () {
    $("body").toggleClass("dark");

    $(this).text(
      $("body").hasClass("dark")
        ? "☀️ Light Mode"
        : "🌙 Dark Mode"
    );
  });

});

$(window).on("load", function () {
  $(".photo-section").each(function (i) {
    $(this)
      .delay(200 * i)
      .queue(function (next) {
        $(this).addClass("show");
        next();
      });
  });
});
