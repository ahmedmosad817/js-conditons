

//Q1

// var x = window.prompt("enter a number") ;

// console.log(x); 



//Q2


// var y = window.prompt("enter a number") ;


// if(y%3==0 && y%4==0) {
//     console.log("yes");
// }
// else {
//     console.log("No");
// }




//Q3


// var first = Number(window.prompt("enter a first number")) ;

// var second = Number(window.prompt("enter a second number")) ;

// if(first>second) {
//     console.log(first);
// }
// else {
//     console.log(second) ; 
// }


//Q4


// var number = Number(window.prompt("enter a first number")) ;

// if(number<0) {
//     console.log("Negative");
// }
// else if (number>0) {
//     console.log("postive");
// }
// else {
//     console.log("ZERO")
// }



//Q5

// var firstNumber = Number(window.prompt("enter a first number")) ;

// var secondNumber = Number(window.prompt("enter a second number")) ;

// var thirdNumber = Number(window.prompt("enter a third number")) ;


// if(firstNumber>secondNumber && secondNumber>thirdNumber) {
//     console.log(firstNumber);
//     console.log(thirdNumber);
// }

// else if (secondNumber>firstNumber && firstNumber>thirdNumber)
// {
//     console.log(secondNumber);
//     console.log(thirdNumber);
// }

// else if (thirdNumber>secondNumber && secondNumber>firstNumber)
// {
//     console.log(firstNumber);
//     console.log(thirdNumber);
// }



//Q6

// var firstNumber = Number(window.prompt("enter a first number")) ;

// if (firstNumber%2==0) {
//     console.log("EVEN");
// }
// else if (firstNumber%2==1) {
//     console.log("odd");
// }
// else {
//     console.log("enter a num");
// }


//Q8

// var letter = String((window.prompt("enter a first number")));

// switch (letter) {
//     case "i":
//     case "o":
//     case "u":
//     case "e":
//     case "a":
//         console.log("vowel");
//         break;
//     default:
//         console.log("notvowel");
//         break;
// }


// Q9

// var x = window.prompt("enter a number") ;

// for(i=1;i<=x;i++) {

//     console.log(i);
// }


//Q10


// var x = window.prompt("enter a number") ;


// for ( i = 1;  i <= 12; i++) {
//     console.log(x*i);
// }


//Q11

// var x = window.prompt("enter a number") ;


// for ( i = 0;  i <= x; i++) {
//     if (i % 2 == 0) {
//         console.log(i); 
//     }

// }


//Q12

// var x = window.prompt("enter a number") ;

// var y = window.prompt("enter a number") ;

// console.log(x**y); 


//Q12 


// var Arabic = Number(window.prompt("Enter Marks of five subjects:")) ;

// var Math = Number(window.prompt("Enter Marks of five subjects:")) ;

// var Science = Number(window.prompt("Enter Marks of five subjects:")) ;

// var English = Number(window.prompt("Enter Marks of five subjects:")) ;


// var Socialstudy = Number(window.prompt("Enter Marks of five subjects:")) ;


// var sum = (English + Science + Socialstudy + Math + Math) ;

// var Average =  sum / 5 ;


// var Percentage = Average;


// console.log(sum);

// console.log(Average);

// console.log(Percentage);




//Q13


















//Q14

// var Computer = Number(window.prompt("enter a student grad")) ;

// var Mathematics =  Number(window.prompt("enter a student grad")) ;

// var Biology =  Number(window.prompt("enter a student grad")) ;

// var Chemistry =  Number(window.prompt("enter a student grad")) ;

// var Physics =  Number(window.prompt("enter a student grad")) ; 


// var total = Physics + Chemistry + Biology + Mathematics + Computer ;


// var Percentage = (total / 500)*100 ;

// if (Percentage >= 90) {
//     console.log(Percentage);
//     console.log("Your Grade is A");
// }
// else if(Percentage >= 80) {
//     console.log(Percentage);
//     console.log("Your Grade is B");
// }
// else if(Percentage >= 70) {
//     console.log(Percentage);
//     console.log("Your Grade is C");
// }
// else if(Percentage >= 60) {
//     console.log(Percentage);
//     console.log("Your Grade is D");
// }
// else if(Percentage >= 40) {
//     console.log(Percentage);
//     console.log("Your Grade is E");
// }
// else
// {
//     console.log(Percentage);
//     console.log("Your Grade is F");
// }




//Q15 

// var month =  window.prompt("enter a student grad") ; 

// switch (month) {
//     case "December":
//     case "October":
//     case "August":
//     case "July":
//     case "May":
//     case "March":
//     case "January":
//         console.log("31");
//         break;
//     case "November":
//     case "September":
//     case "June":
//     case "April":
//         console.log("30");
//         break;
//     case "february":
//         console.log("29");
//         break;
//     default:
//         console.log("enter a correct month")
//         break;
// }



//Q16

// var character = window.prompt("enter a student character");

// switch (character) {
//     case "i":
//     case "o":
//     case "u":
//     case "e":
//     case "a":
//         console.log("vowel");
//         break;
//     default:
//         console.log("consonant");
//         break;
// }



//Q17


// var firstNum =  Number(window.prompt("enter a student grad")) ; 

// var secondNum =  Number(window.prompt("enter a student grad")) ; 


// switch (true) {
//     case firstNum>secondNum:
//         console.log("the maximum number",firstNum);
//         break;
//     case secondNum>firstNum:
//         console.log("the maximum number",secondNum);
//         break;
//     default:
//         console.log("error");
//         break;
// }



//Q18


// var num =  Number(window.prompt("enter a student grad")) ; 

// switch (true) {
//     case num%2==0:
//         console.log("even");
//         break;
//     case num%2==1:
//         console.log("odd");
//         break;
//     default:
//         console.log("error");
//         break;
// }





//َQ19
// var num =  Number(window.prompt("enter a student grad")) ; 

// switch (true) {
//     case num>0:
//         console.log("positive");
//         break;
//     case num<0:
//         console.log("negative");
//         break;
//     default:
//         console.log("Zero");
//         break;
// }



//َQ20

// var symbol =  window.prompt("enter a student grad") ; 

// var num1 =  Number(window.prompt("enter a student grad")) ;

// var num2 =  Number(window.prompt("enter a student grad")) ;


// switch (symbol) {
//     case "*":
//         console.log(num1*num2);
//         break;
//     case "+":
//         console.log(num1+num2);
//         break;
//     case "-":
//         console.log(num1-num2);
//         break;
//     case "/":
//         console.log(num1/num2);
//         break;
//     default:
//         console.log("error");
// }




