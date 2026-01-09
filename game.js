var gamePattern=[];
var colors=["red","green","blue","yellow"];
var chosenColor="";       //declaring globally
var userPattern=[];
var level=0;
var started=false;


$(document).keypress(function(){
    if(!started){
        $("#level-title").text("Level " + level);
        nextSequence();
        started=true;
    }    
});
function checkAnswer(curLevel) {

  if (userPattern[curLevel] === gamePattern[curLevel]) {
     // check if user finished sequence
    if (userPattern.length === gamePattern.length) { 
      setTimeout(function () {    // call nextSequence after delay
        nextSequence();
      }, 1000);
    }

  } else { 
    playSound("wrong");
    $("body").addClass("game-over");
    setTimeout(function(){
        $("body").removeClass("game-over");
    },200);
    $("#level-title").text("Game over! Press any Key to start again!");
    startOver();
}
}

function startOver(){
    level=0;
    started=false;
    gamePattern=[];
}

function playSound(name){
    var audio = new Audio("sounds/" + name+ ".mp3");
    audio.play();
}
function nextSequence(){
    userPattern=[];
    level++;
    $("#level-title").text("Level " + level);

    var randomNum= Math.floor(Math.random()*4);

    chosenColor=colors[randomNum];
    gamePattern.push(chosenColor);
    $("#" + chosenColor).fadeIn(100).fadeOut(100).fadeIn(100); 
    playSound(chosenColor);

}
function animatePress(curColor){
  $("#" + curColor).addClass("pressed");
  setTimeout(function () {
    $("#" + curColor).removeClass("pressed");
  }, 100);
}


$(".btn").click(function(){
    var userColor=$(this).attr("id");  // this = button got clicked -> .attr("id") = gets the value of id
    userPattern.push(userColor);
    playSound(userColor);
    animatePress(userColor);
    checkAnswer(userPattern.length-1);
    // console.log("User: " + userPattern);
    // console.log("Game: " + gamePattern);

});

