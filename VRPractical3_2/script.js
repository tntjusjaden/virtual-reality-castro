let scene;


window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene")
  let snowman=document.getElementbyid("snowman");
  snowman.r=0;
  snowman.dr=1;
  snowman.addEventListener("mouseenter", function() {
    this.rotate = true;
     });
  snowman.addEventListener("mouseleave", function() {
     this.rotate = false;
     });
      
  loop();
})

function loop(){
 if(snowman.rotate){
  snowman.r += snowman.dr;
 
    
  window.requestAnimationFrame(loop);
  snowman.setAttribute("rotation",{x:0,y:snowman.r,z:0});
 } else {
   window.requestAnimationFrame(loop);
 }
}