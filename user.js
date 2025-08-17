function user(name) {
  let balance = 0;

  return {
    getName: function () {
      return name;
    },
    deposit: function (amount) {
      balance += amount;
      return balance;
    },
    getBalance: function () {
      return balance;
    }
  };
}

const u1 = user("David");
console.log(u1.getName());    // David
console.log(u1.deposit(100)); // 100
console.log(u1.getBalance()); // 100


console.log(u1.balance); // undefined
