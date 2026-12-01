export function createSlideshow(id){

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