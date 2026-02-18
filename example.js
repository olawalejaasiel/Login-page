// let i = 0;
// while(i < 100){
//     console.log("I love you");
//     i++;
// }


function grade(){
    if (Grade >= 70){
        alert("A");
    }
    else if(Grade >= 60){
       alert("B");
    }
    else if(Grade >= 50){
        alert("C")
    }
    else if (Grade >= 40){
        alert("D")
    }
    else{
        alert("F")
    }
}
let Grade = 0;
while (Grade <= 100){
    console.log(grade())
    Grade = Grade + 10;
}
