let balance = 1000
let savedpin = 1234
let userpin = +prompt("enter your pin")
if (savedpin === userpin) {
let choice = +prompt("Welcome to JS Atm 💳 \n\n"+  
  "1️⃣ Check Balance\n" +
  "2️⃣ Withdraw\n" +
  "3️⃣ Deposit\n" +
  "4️⃣ Exit\n\n" +
  "Enter your choice (1-4):")
  
  switch (choice) {
    case 1:
        alert("Your current balance: $"+ balance)
        break;
      case 2:
        let Withdraw= +prompt("how much to withdraw")
        if (Withdraw <= balance) {
            alert("withdrawal Successful now your current balance is: $" + (balance - Withdraw) );
        } else {
            alert("insufficient balance")
        }
        break;
  case 3:
        let Deposit= +prompt("How much to deposit")
        alert("deposit successful now your current balance is: $" + (balance + Deposit));
        break;
  case 4:
        alert("ThankYou for using ATM")
        break;
  
    default:
       alert("Invalid option!")
        break;
  }
} else {
    alert("Incorrect PIN!")
}