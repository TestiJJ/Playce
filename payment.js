// ===== Hardcoded account info =====
const accountInfo = {
  number: '8146528644',
  bank: 'Opay',
  name: 'Jokotoye Testimony Idowu'
};

// ===== Display selected item =====
const selectedItem = JSON.parse(localStorage.getItem('selectedItem'));
const itemDiv = document.getElementById('selected-item');

if (selectedItem) {
  itemDiv.innerHTML = `
    <img src="${selectedItem.image}" alt="${selectedItem.game}" style="max-width:100%; border-radius:8px; margin-bottom:10px;">
    <video controls style="width:100%; border-radius:8px; margin-bottom:10px;">
      <source src="${selectedItem.video}" type="video/mp4">
    </video>
    <p><strong>Game:</strong> ${selectedItem.game}</p>
    <p><strong>Account Name:</strong> ${selectedItem.accountName}</p>
    <p><strong>Price:</strong> ₦${selectedItem.price}</p>
  `;
} else {
  itemDiv.innerHTML = "<p>No item selected. Go back and select a game/account.</p>";
}

// ===== Handle payment form submission =====
document.getElementById('payment-form').addEventListener('submit', function(e) {
  e.preventDefault();

  const email = document.getElementById('email').value.trim();
  const note = document.getElementById('note').value.trim();

  if (!email) {
    alert("Please enter your email.");
    return;
  }

  // ===== Save order in localStorage =====
  const logs = JSON.parse(localStorage.getItem('orderLogs')) || [];
  const order = {
    game: selectedItem?.game || 'Unknown',
    accountName: selectedItem?.accountName || 'Unknown',
    price: selectedItem?.price || 'Unknown',
    email,
    note,
    sentTo: accountInfo,
    paid: false,
    date: new Date().toLocaleString()   
  };
  logs.push(order);
  localStorage.setItem('orderLogs', JSON.stringify(logs));

  // ===== Send pending payment email via EmailJS v4 =====
  emailjs.send('service_k9pqg6p', 'template_0jppzq5', {
    to_email: email,
    game: order.game,
    account_name: order.accountName,
    price: order.price,
    account_number: accountInfo.number,
    account_bank: accountInfo.bank,
    account_name_full: accountInfo.name,
    note: note
  })
  .then(() => {
    alert(`✅ Order submitted! A pending payment email has been sent to ${email}`);
    localStorage.removeItem('selectedItem');
    document.getElementById('payment-form').reset();
  })
  .catch((error) => {
    console.error("EmailJS Error:", error);
    alert(`⚠️ Order saved, but email failed to send. Check console for details.`);
  });
});
       