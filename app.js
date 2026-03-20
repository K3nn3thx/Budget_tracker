let transactions = JSON.parse(localStorage.getItem('transactions')) || [];

function updateUI() {
  const list = document.getElementById('list');
  const balance = document.getElementById('balance');

  list.innerHTML = '';
  let total = 0;

  transactions.forEach((t, index) => {
    total += Number(t.amount);

    const li = document.createElement('li');
    li.innerHTML = `${t.desc}: ₱${t.amount} 
    <button onclick="deleteTransaction(${index})">❌</button>`;
    list.appendChild(li);
  });

  balance.innerText = total;
  localStorage.setItem('transactions', JSON.stringify(transactions));
}

function addTransaction() {
  const desc = document.getElementById('desc').value;
  const amount = document.getElementById('amount').value;

  if (!desc || !amount) return;

  transactions.push({ desc, amount });
  updateUI();

  document.getElementById('desc').value = '';
  document.getElementById('amount').value = '';
}

function deleteTransaction(index) {
  transactions.splice(index, 1);
  updateUI();
}

updateUI();

// Register service worker
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('service-worker.js');
}
