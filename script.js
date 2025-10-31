//Q1
let i;
for (let i = 1; i < 101; i++) {


    if (i % 3 === 0 && i % 5 === 0) {
        console.log("fizzbuz");
    }
    else if (i % 3 === 0) {
        console.log("fizz");
    }
    else if (i % 5 === 0) {
        console.log("buzz");
    }
    else {
        console.log(i);

    }
}

// Q2
let odd = 0;
let even = 0;
let t;
for (let t = 1; t <= 100; t++) {
    if (t % 2 === 0) {
        even += t;
    }
    else {
        odd += t;
    }

}
console.log(odd);
console.log(even);



// Q3

let numberr = 2544;
let isprime = true;


for (let i = 2; i < numberr; i++) {
    if (numberr % i === 0) {
        isprime = false;
        break;

    }
}
if (isprime) {
    console.log("prime h bhai")
}
else {
    console.log("prime nhiii h bhai")
}


// Q4 
let n = 0;
for (let i = 1; i <= 100; i++) {
    if (i % 7 === 0) {
        n++;
    };

}
console.log(n + "digit divide hote h bhai 7 se ")


// Q5
let year = 2023;

if (year % 400 === 0) {
    console.log("leap year hai")
}
else if (year % 100 === 0) {
    console.log("leap year nhi hai")
}
else if (year % 4 === 0) {
    console.log("leap year hai")
}
else {
    console.log(" leap year nhi h bhai");
}


// Q6
for (let i = 30; i >= 1; i--) {

    if (i === 15) {
        console.log("half there")
    }
    else if (i === 5) {
        console.log("almost there")
    }
    else {
        console.log(i);
    }


}
// Q7
let start = 10;
let end = 102;
let sum = 0;
for (let i = start; i <= end; i++) {
    sum += i;

}
console.log(`the sum of number between 10 to 102 is ` + " " + sum);


//Q8
{
    let count = 0;
    let sum = 0;
    for (let i = 1; i <= 100; i++) {
        if (i % 9 === 0) {
            console.log(i);
            count++;
            sum += i;

        }
    }
    console.log(`shyd ${count} hai `)
    console.log(`or sum ${sum} hai `)
}



//Q9
for (let t = 1; t * t<= 100; t++) {
    console.log(t * t);
}




//Q10
let marks = prompt("apne marks add kro bhai ");

if (marks >= 90) {
    console.log("A+")
}
else if (marks >= 80) {
    console.log("A")
}
else if (marks >= 70) {
    console.log("B")
}
else if (marks >= 60) {
    console.log("C");
}
else {
    console.log("fail");
}