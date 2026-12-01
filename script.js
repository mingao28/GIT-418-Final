'use strict';
(function(){
	let now = new Date();
	let span = $("footer span");
	span.html(now.getFullYear());
})();
$(function(){
    $(".tabs").tabs({
	});
})

let artworks = null;

$.get("", function(data){
    displayArt(data);
    console.log(data);
    artworks = data;
}, "json").fail(function(){
    $("#display").empty();
    $("#display").append("There was an error with the API");
});