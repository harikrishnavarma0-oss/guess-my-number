'use strict';



let secretNumber = Math.trunc(Math.random() *20)+1;
// document.querySelector('.guess'). textContent = secretNumber;

let score = 20;
let highestscore =0;


document.querySelector('.check') .addEventListener
('click',function() {

    const guess = Number(document.querySelector('.checkbox').value);
    console.log(guess);
    if (guess === 0 || guess === 21){
        document.querySelector('.start').textContent = '🧹Not vaild input';
    }
    else if(guess === secretNumber) {
        document.querySelector('.start').textContent = '🎊Correct Number';
document.querySelector('body').style.backgroundColor = '#60b347';
document.querySelector('.guess'). textContent = secretNumber;
document.querySelector('.guess').style.width = '25rem';
 
  
   
   }
     if( guess === secretNumber){
       
   highestscore = score;
      document.querySelector('.highestscore').textContent = `🍻Highest score: ${highestscore}`;
 }
    else if (guess > secretNumber){
        if(score > 1) {
        document.querySelector('.start').textContent = 'To high';
        score--;
          document.querySelector('.score').textContent = score;
        }
        else{
            document.querySelector('.start').textContent = 'You lost the game'; 
            document.querySelector('.score').textContent = 0;
            
        }
       

      

    }
    else if (guess < secretNumber){
       if(score > 1) {
        document.querySelector('.start').textContent = 'To Low';
        score--;
          document.querySelector('.score').textContent = score;
        }
        else{
            document.querySelector('.start').textContent = 'You lost the game'; 
            document.querySelector('.score').textContent = 0;
          
        }
      
    }

});
document.querySelector('.again') .addEventListener
('click',function() {
score =20;
  secretNumber = Math.trunc(Math.random() * 20) + 1;

       document.querySelector('.start').textContent = 'start guessing......';
document.querySelector('body').style.backgroundColor = '#222';
document.querySelector('.guess').style.width = '15rem';
document.querySelector('.checkbox').value ="";
document.querySelector('.guess').textContent = '?';
document.querySelector('.score').textContent = score;
});


