//QUESTION 1: Give an array of user objects, return a new array containing 
// only users who have isActive: true and an age greater than or equal to 18.
const users = [
    {name: "Amara", age:24, isActive: true},
    {name: "Tunde", age:17, isActive: true},
    {name: "Zainab", age:31, isActive: false},
    {name: "Kelechi", age:18, isActive: true},
];

const active = users.filter((user) => {
    return user.isActive == true && user.age >= 18
})
console.log(active)


// QUESTION 2: Write a function that removes null, undefined, and empty strings (""), 
// while keeping the number 0 and boolean false.
const rawValues = [ 0, 15, null, "Lagos", "", undefined, false, "JS"]

const newArray = rawValues.filter((value) => {
    return value !== null && value !== undefined && value !== "" && value !== 0
})
console.log(newArray)

// QUESTION 3: Give an array of order items, return an array of formatted string("${name}": "$${total}")
// for orders where the order(price * quantity) is greater than or equal to 50.
const orders = [
    {name: "Keyboard", price: 45, quantity: 1},
    {name: "Monitor", price: 180, quantity: 2},
    {name: "Mousepad", price: 15, quantity: 2},
    {name: "USB Hub", price: 25, quantity: 2},
];

const formattedOrder = orders.filter((order) => {
    return order.price * order.quantity >= 50
})
    .map ((order) => {
        return `${order.name} - $${order.price * order.quantity}`;
    });
    console.log(formattedOrder);