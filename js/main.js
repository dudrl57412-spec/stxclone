window.addEventListener("load", function () {
  // a태그 초기화
  const aTag = this.document.querySelectorAll("a");
  aTag.forEach(function (a) {
    a.addEventListener("click", (e) => {
      e.preventDefault();
    });
  });
  // function(){실행하는 내용}
  //   this.alert("hi");
  // gnb에 마우스 엔터 했을때
  const gnb = this.document.querySelector(".gnb");
  const headerBg = this.document.querySelector(".header-bg");
  gnb.addEventListener("mouseenter", function () {
    headerBg.style.height = "400px";
  });
  //   gnb에 마우스 떠날때
  gnb.addEventListener("mouseleave", function () {
    headerBg.style.height = "0px";
  });
  // wisual btn 클릭했을때
  const visualbtn = this.document.querySelector(".visual-btn");
  const business = this.document.querySelector(".business");
  visualbtn.addEventListener("click", () => {
    this.window.scrollTo({
      top: business.offsetTop,
    });
  });
  // 회사소개
  const aboutmenu = this.document.querySelector(".aboutMenu");
  const aboutsection = this.document.querySelector(".about");
  aboutmenu.addEventListener("click", () => {
    this.window.scrollTo({ top: aboutsection.offsetTop });
  });
});
