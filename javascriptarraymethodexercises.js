// https://chatgpt.com/s/t_6b116c2045b081918bb800eedb0edfb5

// exercise 1:
let numbers = [2, 4, 6, 8, 10];
let double = numbers.map((number) => {
    return number * 2
})
console.log(double)

// exercise 2
let names = ["john", "peter", "mary", "james"];
let uppercase = names.map((name) => {
    return name.toUpperCase()
})
console.log(uppercase)

// exercise 3
let products = [
    { name: "Laptop", price: 500000 },
    { name: "Phone", price: 200000 },
    { name: "Tablet", price: 150000 }
];
let productName = products.map((product) => {
    return product.name
})
console.log(productName)

// exercise 4:
let scores = [45, 60, 70, 80, 90];
let addScores = scores.map((score) => {
    return score + 10
})
console.log(addScores)

// exercise 5:
let figures = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let evenFigures = figures.filter((figure) => {
    return figure % 2 == 0
})
console.log(evenFigures)

// exercise 6:
let people = [
    { name: "John", age: 15 },
    { name: "Mary", age: 22 },
    { name: "Peter", age: 17 },
    { name: "James", age: 30 }
];

let adults = people.filter((person) => {
    return person.age >= 18
})
console.log(adults)

// exercise 7:
let cart = [
    { name: "Laptop", price: 500000 },
    { name: "Mouse", price: 15000 },
    { name: "Phone", price: 200000 },
    { name: "Keyboard", price: 30000 }
];
let expensive = cart.filter((item) => {
    return item.price > 100000
})
console.log(expensive)

// exercise 8
let students = [
    { name: "John", score: 45 },
    { name: "Mary", score: 80 },
    { name: "Peter", score: 35 },
    { name: "James", score: 65 }
];
let passMark = students.filter((student) => {
    return student.score >= 50
})
console.log(passMark)

// exercise 9:
let digits = [10, 25, 45, 60, 80, 100];
let firstDigit = digits.find((digit) => {
    return digit > 50 
})
console.log(firstDigit)

// exercise 10:
let users = [
    { id: 1, name: "John" },
    { id: 2, name: "Mary" },
    { id: 3, name: "Peter" },
    { id: 4, name: "James" }
];
let him =  users.find((user) => {
    return user.name == "Peter"
})
console.log(him)

// exercise 11:
let goods = [
    { id: 101, name: "Laptop", price: 500000 },
    { id: 102, name: "Phone", price: 200000 },
    { id: 103, name: "Tablet", price: 150000 }
];
// Find the product with ID 102.
let result = goods.find((good) => {
    return good.id == 102
})
console.log(result)

// exercise 12:
let seats = [
    { seat: "A1", available: false },
    { seat: "A2", available: false },
    { seat: "A3", available: true },
    { seat: "A4", available: true }
];
let availableSeats = seats.find((seat) => {
    return seat.available == true
})
console.log(availableSeats)

// exercise 13: 
let values = [10, 20, 30, 40, 50];
let sum = values.reduce((acc, val) => {
    return acc + val;
}, 0);
console.log(sum)

// exercise 14:
let carts = [
    { product: "Laptop", price: 500000 },
    { product: "Phone", price: 200000 },
    { product: "Headphones", price: 50000 }
];
let total = carts.reduce((acc, cart) => {
    return acc + cart.price
}, 0)
console.log(total)

// exercise 15:
let quantities = [12, 45, 7, 89, 23, 56];
let largest = quantities.reduce((acc, quan) => {
    return acc > quan ? acc : quan;
}, 0)
console.log(largest
)

// exercise 16:
let studentScores = [70, 80, 90, 60, 100];
let totalScore = studentScores.reduce((acc,score) => {
    return acc + score
}, 0)

let averageScore = totalScore / studentScores.length
console.log(averageScore)

// exercise 17:
let learners = [
    { name: "John", score: 45 },
    { name: "Mary", score: 80 },
    { name: "Peter", score: 35 },
    { name: "James", score: 65 },
    { name: "Sarah", score: 90 }
];
let pass = learners.filter((learner) => {
    return learner.score >= 50
})
.map((learner) => {
    return learner.name
})
console.log(pass)


// exercise 18:

let cartProducts = [
    { name: "Laptop", price: 500000 },
    { name: "Mouse", price: 15000 },
    { name: "Phone", price: 200000 },
    { name: "Keyboard", price: 30000 },
    { name: "Tablet", price: 150000 }
];

let expensiveProducts = cartProducts.filter((cartProduct) => {
    return cartProduct.price > 50000
})

.reduce((acc, cartProduct) => {
    return acc + cartProduct.price
}, 0)
console.log(expensiveProducts)

// exercise 19:
let pupils = [
    { name: "john", score: 40 },
    { name: "mary", score: 80 },
    { name: "peter", score: 60 },
    { name: "james", score: 30 }
];
let passed = pupils.filter((pupil) => {
    return pupil.score >= 50
})
.map((pupil) => {
    return pupil.name.toUpperCase()
})
console.log(passed)

// exercise 20:
let shoppingCarts = [
    { name: "Laptop", price: 500000, inStock: true },
    { name: "Phone", price: 200000, inStock: false },
    { name: "Mouse", price: 15000, inStock: true },
    { name: "Keyboard", price: 30000, inStock: true },
    { name: "Monitor", price: 150000, inStock: false }
];

let totalPrice = shoppingCarts.reduce((acc, cart) => {
    return acc + cart.price
}, 0)
console.log(totalPrice)