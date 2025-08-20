// დავალება 1: ცვლადები


let userName = "Ana Kesaria";          // სტრიქონი
let userAge = 18;                      // რიცხვი
let isStudent = true;                  // ლოგიკური მნიშვნელობა
let favoriteHobby = null;              // null ან undefined

console.log("სახელი:", userName);
console.log("ასაკი:", userAge);
console.log("სტუდენტია?:", isStudent);
console.log("ჰობი:", favoriteHobby);

// დავალება 2: ოპერატორები


let num1 = 10;
let num2 = 5;

let sum = num1 + num2;             // ჯამი
let difference = num1 - num2;      // სხვაობა
let product = num1 * num2;         // ნამრავლი
let quotient = num1 / num2;        // განაყოფი

console.log("ჯამი:", sum);
console.log("სხვაობა:", difference);
console.log("ნამრავლი:", product);
console.log("განაყოფი:", quotient);

// შედარებები
console.log("num1 მეტია num2-ზე?", num1 > num2);
console.log("num1 უდრის num2-ს?", num1 === num2);
console.log("num1 არ უდრის num2-ს?", num1 !== num2);


// დავალება 3: პირობითი ოპერაციები (if)


let score = 87;  
if (score >= 90) {
    console.log("შესანიშნავი");
} else if (score >= 80) {
    console.log("ძალიან კარგი");
} else if (score >= 70) {
    console.log("კარგი");
} else if (score >= 60) {
    console.log("დამაკმაყოფილებელი");
} else {
    console.log("სწავლის გაგრძელება");
}
