const max = prompt("Enter the max random  number:");
const random = Math.floor(Math.random()*max) +1;

let guess = prompt("guess the number:");

while(true){
    if(guess=="quit"){
        console.log("quitting game::");
        break;
    };

    if(guess==random){
         console.log("congrats:you are right...!!Random number was",random);
         break;
    }

    else if(guess<random){
        guess= prompt("hint : your guess was too small,please try again:");
    }
    else {
        guess = prompt("hint : your guess wass too long,please try again:");
    }


};
