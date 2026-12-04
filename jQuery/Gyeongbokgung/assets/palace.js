/* palace.js - 페이지 전환 시 미디어 정지 + STEP 03 사진 팝업 */
(function($){
  "use strict";

  // 페이지를 벗어날 때 재생 중인 영상과 음악을 정지합니다.
  function stopMedia(){
    document.querySelectorAll("video,audio").forEach(function(media){
      if(!media.paused) media.pause();
    });
  }

  // jQuery Mobile 페이지 전환 이벤트
  if($ && $.mobile){
    $(document).on("pagehide", '[data-role="page"]', stopMedia);
  }

  // 이벤트 위임: 12개 이미지 각각이 아니라 document 한 곳에서 클릭을 처리합니다.
  // 나중에 갤러리 이미지가 추가되어도 같은 코드로 동작합니다.
  $(document).on("click", ".photo-link", function(){
    var imagePath = $(this).attr("data-src");
    var imageTitle = $(this).attr("data-title");

    $("#largePhoto")
      .attr("src", imagePath)
      .attr("alt", imageTitle);

    $("#largeTitle").text(imageTitle);
  });

  // 팝업이 닫힐 때 큰 이미지의 대체 텍스트를 기본 상태로 되돌립니다.
  $(document).on("popupafterclose", "#galleryPopup", function(){
    $("#largePhoto").attr("alt", "선택한 사진");
  });

})(window.jQuery);
