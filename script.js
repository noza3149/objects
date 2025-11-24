//ამოცანა 1:

const bankAccount = {
  balance: 1000,
  deposit(amount) {
    this.balance += amount;
    return this.balance;
  },
  withdraw(amount) {
    this.balance -= amount;
    return this.balance;
  },
  getBalance() {
    return this.balance;
  },
};

console.log("Initial Balance:", bankAccount.getBalance());
console.log("After Deposit of 500:", bankAccount.deposit(500));
console.log("After Withdrawal of 200:", bankAccount.withdraw(200));
console.log("Final Balance:", bankAccount.getBalance());

//ამოცანა 2:
const products = [
  { name: "Mouse", price: 25, quantity: 5 },
  { name: "Keyboard", price: 75, quantity: 3 },
  { name: "Monitor", price: 300, quantity: 1 },
];

const productsWithTotal = products.map((product) => {
  return {
    ...product,
    total: product.price * product.quantity,
  };
});

const expensiveProducts = productsWithTotal.filter(
  (product) => product.total > 100
);
productsWithTotal.forEach((product) => {
  console.log(`Product: ${product.name}, total price: ${product.total} units`);
});
console.log("Products with total price greater than 100:", expensiveProducts);

// ამოცანა 3:

const student = {
  name: "Alice",
  age: 21,
  grades: [85, 78, 92, 67, 88],
  getAverageGrade() {
    const total = this.grades.reduce((sum, grade) => sum + grade, 0);
    return total / this.grades.length;
  },
  isPassed() {
    return this.getAverageGrade() > 60;
  },
};

console.log("Average Grade:", student.getAverageGrade());
console.log("Is Passed:", student.isPassed());

// ამოცანა 4:


const users = [
  { id: 1, name: "ana", active: true },
  { id: 2, name: "giorgi", active: false },
  { id: 3, name: "mari", active: true },
  { id: 4, name: "luka", active: false },
];
const activeUsers = users.filter((user) => user.active);
const userNames = users.map((user) => user.name);
console.log("Active Users:", activeUsers);
console.log("User Names:", userNames);
