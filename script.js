let balance = 0;
let transactionCount = 0;

document.getElementById("depositBtn").addEventListener("click", function() {
  const depositInput = document.getElementById("depositAmount");
  const amount = parseFloat(depositInput.value);

  if (amount > 0) {
    balance += amount; 
    document.getElementById("balance").innerText = balance; 
    addTransaction(amount, "Deposit"); 
  }

  depositInput.value = ""; 
});

document.getElementById("withdrawBtn").addEventListener("click", function() {
  const withdrawInput = document.getElementById("withdrawAmount");
  const amount = parseFloat(withdrawInput.value);

  if (amount > 0 && amount <= balance) {
    balance -= amount; 
    document.getElementById("balance").innerText = balance; 
    addTransaction(amount, "Withdraw"); 
  } else {
    alert("Invalid or insufficient balance");
  }

  withdrawInput.value = ""; 
});

function addTransaction(amount, type) {
  transactionCount++;
  const tableBody = document.getElementById("history");

  let colorClass = "";
  if (type === "Deposit") {
    colorClass = "text-green-600";
  } else {
    colorClass = "text-red-600";
  }

  const row = document.createElement("tr");
  row.innerHTML = 
    '<td class="border border-gray-400 p-2">' + transactionCount + '</td>' +
    '<td class="border border-gray-400 p-2">' + amount + '</td>' +
    '<td class="border border-gray-400 p-2 ' + colorClass + '">' + type + '</td>';

  tableBody.prepend(row);
}
