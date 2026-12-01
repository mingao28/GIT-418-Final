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

import {createSlideshow} from "./modules/slideshow.js";
createSlideshow("work");

$( function() {
    $( ".draggable" ).draggable();
  } );