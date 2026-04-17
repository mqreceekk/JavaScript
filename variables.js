
//výpis hodnot proměnných
console.log("Tohle je moje první JavaScript appka");

//proměnné
//datové typy umí JS sám rozeznat, protože má dinamický typový systém

let number = 5; //celé číslo
let floatNumber = 5.5; //desetinné číslo
let message = "Těšíme se na výlet do Dukovan"; //řetězec
let isAdmin = true; //pravdivostní typ

//pole je datová struktura, která umí uložit více hodnot
let fruits = ["mango", "apple", "banana", "strawberry", "kiwi"];
let numbers = [10, -5, -67, 56, 71, 14, 420, 857, 999];
let mix = [true, 3.59, "chleba", 1456, "lama"];

//výpis do konzole
console.log("Number: " + numbers);
console.log("FloatNumber: " + floatNumber);
console.log("String: " + message);
console.log("Bool: " + isAdmin);
console.log("Fruits: " + fruits);
console.log("Numbers: " + numbers);
console.log("Mix: " + mix);

//načtení hodnoty od uživatele
let numberA = Number (prompt("First number?"));
let numberB =  Number (prompt("Second number?"));
//výchozí číslo, které načteme od uživatele je řetězec, proto musíme hodnotu konvertovat na číslo
let result = numberA + numberB;
console.log("A + B: " + result);