document.getElementById("loanForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const amount = parseFloat(document.getElementById("amount").value);
  const interest = parseFloat(document.getElementById("interest").value) / 100 / 12;
  const years = parseInt(document.getElementById("years").value);
  const payments = years * 12;

  // Formula bulanan pinjaman
  const x = Math.pow(1 + interest, payments);
  const monthly = (amount * x * interest) / (x - 1);

  if (isFinite(monthly)) {
    document.getElementById("result").innerHTML = `
      💰 Monthly Payment: RM${monthly.toFixed(2)} <br>
      📈 Total Payment: RM${(monthly * payments).toFixed(2)} <br>
      💸 Total Interest: RM${((monthly * payments) - amount).toFixed(2)}
    `;
  } else {
    document.getElementById("result").innerHTML = "❌ Please check your input.";
  }
});
