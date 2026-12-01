'use strict';

$(function(){
    $(".tabs").tabs({
	});
})
// let artworks = null;

//should call and display all artworks in the json?

// $.get("https://46356f32-7203-4340-8800-79b22716c1a6.mock.pstmn.io", function(data){
//     displayArt(data);
//     console.log(data);
//     artworks = data;
// }, "json").fail(function(){
//     $("#display").empty();
//     $("#display").append("There was an error with the API");
// });

function createCarousel(id){

	let imgs = document.querySelectorAll(`#${id} img`);

	let prevImg = document.getElementById("prev");
	let nextImg = document.getElementById("next");

	let currentIndex = 0;

	nextImg.addEventListener("click", function(){
		if(currentIndex == imgs.length - 1){
			currentIndex = 0;
		}else{
			currentIndex++;
		}
		for(let i = 0; i < imgs.length; i++){
			if(i == currentIndex){
				imgs[i].classList.remove("hidden");
			}else{
				imgs[i].classList.add("hidden");
			}
		}
	});

	prevImg.addEventListener("click", function(){
		if(currentIndex == 0){
			currentIndex = imgs.length - 1;
		}else{
			currentIndex--;
		}
		for(let i = 0; i< imgs.length; i++){
			if(i == currentIndex){
				imgs[i].classList.remove("hidden");
			}else{
				imgs[i].classList.add("hidden");
			}
		}
	});
};
createCarousel("work");

$( function() {
    $( ".draggable" ).draggable();
  } );