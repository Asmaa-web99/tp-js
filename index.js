// Exercice 1
var x = 5;
let y = 10;
const z = 15;

// 2. Réassignation
x = 6; // Pas d'erreur, var est réassignable
y = 11; // Pas d'erreur, let est réassignable
// z = 16; // Erreur: Assignment to constant variable.

console.log(x, y, z);

// ->Explication : const ne peut pas être réassigné, alors que var et let le peuvent.

// Exercice 2

function testScope() {
  if (true) {
    var a = "var visible partout";
    let b = "let visible ici seulement";
    console.log(b); // Fonctionne car dans le bloc
  }
  console.log(a); // Fonctionne car var a une portée de fonction
  // console.log(b); // Erreur: b is not defined, car let a une portée de bloc
}
testScope();

// Exercice 3
function sayHello(name) {
  return `Bonjour ${name}`;
}

const sayHelloArrow = (name) => `Bonjour ${name}`;

console.log(sayHello("Alice"));
console.log(sayHelloArrow("Bob"));

// Différences principales:
// 1. Syntaxe plus concise pour les fléchées
// 2. Pas de binding de 'this' dans les fonctions fléchées
// 3. Les fonctions fléchées ne peuvent pas être utilisées comme constructeurs

// Exercice 4
const person = {
  name: "Sara",
  sayHello: function () {
    console.log("Bonjour " + this.name);
  },
  sayHelloArrow: () => {
    console.log("Bonjour " + this.name);
  },
};

person.sayHello(); // Bonjour Sara
person.sayHelloArrow(); // Bonjour undefined (car les fléchées n'ont pas leur propre this, elles héritent du contexte parent)

// index.js
import message, { PI, carre } from "./mathUtils.js";

message(); // 📘 Module mathUtils chargé !
console.log("PI =", PI);
console.log("Carré de 5 =", carre(5));

// Exercice 5
const fruits = ["pomme", "banane", "orange"];
fruits.push("kiwi");
fruits.pop();
console.log(fruits); // ["pomme", "banane", "orange"] (car on a ajouté kiwi puis enlevé)

// Exercice 6
const nums = [1, 2, 3, 4, 5];

// Multiplie chaque nombre par 2
console.log(nums.map(n => n * 2)); // [2, 4, 6, 8, 10]

// Garde seulement les nombres pairs
console.log(nums.filter(n => n % 2 === 0)); // [2, 4]

// Calcule la somme totale
console.log(nums.reduce((sum, n) => sum + n, 0)); // 15

// Exercice 7
console.log(nums.find(n => n > 3)); // 4
console.log(nums.some(n => n < 0)); // false
console.log(nums.every(n => n > 0)); // true

// Exercice 8
const user = { id: 1, name: "Ali", city: "Rabat" };

// Déstructuration
const { name, city } = user;
console.log(`${name} habite à ${city}`); // Ali habite à Rabat

// Renommage
const { name: fullName, ...rest } = user;
console.log(fullName); // Ali
console.log(rest); // { id: 1, city: "Rabat" }

// Exercice 9
const p = new Promise((resolve) => {
  setTimeout(() => resolve("Opération terminée !"), 2000);
});

p.then(result => console.log(result)); // Affiche "Opération terminée !" après 2 secondes

// Exercice 10
async function getUsers() {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await res.json();
    console.log(data);
  } catch (e) {
    console.error("Erreur :", e.message);
  }
}

getUsers();

// Exercice 11
const name = "Nadia";
const hour = new Date().getHours();
console.log(`Bonjour ${name}, il est ${hour}h`);

// Exercice 12
const arr1 = [1, 2];
const arr2 = [...arr1, 3, 4];
console.log(arr2); // [1, 2, 3, 4]

function sum(...numbers) {
  return numbers.reduce((a, b) => a + b, 0);
}
console.log(sum(1, 2, 3, 4)); // 10

// Exercice 13
const settings = { theme: null };
console.log(settings.theme ?? "light"); // light (car theme est null)

const user2 = { profile: { email: "x@y.com" } };
console.log(user2.profile?.email); // x@y.com
console.log(user2.address?.city);  // undefined

// Gestion des produits
const produits = [
  { nom: "Lait", prix: 10, expireLe: "2025-12-01" },
  { nom: "Yaourt", prix: 5, expireLe: "2024-01-01" },
  { nom: "Jus", prix: 8, expireLe: "2026-02-15" },
];

const aujourdHui = new Date();

const valides = produits.filter(p => new Date(p.expireLe) > aujourdHui);
const total = valides.reduce((s, p) => s + p.prix, 0);

console.log("Produits valides :", valides);
console.log("Total :", total, "DH");

