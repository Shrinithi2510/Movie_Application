function showPaymentPopup1() {
  document.getElementById("paymentWarningPopup").style.display = "flex";
}
function closePopofNotes() {
  document.getElementById("paymentWarningPopup").style.display = "none";
}

//   ---------------------------------------------------------------------------------------
function showPaymentPopup() {
  const aadhar = document.getElementById("addmoney-aadhar").value.trim();
  const pan = document.getElementById("addmoney-pan").value.trim();
  const gmail = document.getElementById("addmoney-gmail").value.trim();
  const password = document.getElementById("addmoney-password").value.trim();
  const amount = document.getElementById("addmoney").value.trim();
  const userId = localStorage.getItem('userId');
  const statusMsg = document.getElementById("addmoney-status-message");
  statusMsg.textContent = "";
  statusMsg.style.color = "red";
  if (!aadhar || !pan || !gmail || !password || !amount) {
    statusMsg.textContent = "All fields are required.";
    setTimeout(() => {
      statusMsg.textContent = "";
    }, 5000);

    return;
  }
  fetch('http://localhost:8080/api/user/add-money-request',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        aadhar: aadhar,
        pan: pan,
        gmail: gmail,
        paymentPassword: password,
        amount: amount,
        userId: userId
      })
    })
    .then(response => response.json())
    .then(data => {
      if (data.success) {
        document.getElementById("processing-status").innerHTML = "";
        statusMsg.textContent = "Proceeding now...";
        statusMsg.style.color = "green";
        setTimeout(() => {
          document.getElementById("payment-popup").style.display = "flex";
        }, 5000);
      }
      else {
        if (data.message === "Generate Payment Password") {
          document.getElementById("paymentWarningPopup").style.display = "flex";
          statusMsg.textContent = data.message || "Transaction failed.";
        }
        else {
          statusMsg.textContent = data.message;
        }
        setTimeout(() => {
          statusMsg.textContent = "";
        }, 5000);
      }
    })
    .catch(error => {
      console.error("Error:", error);
      statusMsg.textContent = "Server error. Please try again.";
      setTimeout(() => {
        statusMsg.textContent = "";
      }, 5000);

    });
}


// --------------------------------------------------------------------------------------
function closePaymentPopup() {
  setTimeout(() => {
    document.getElementById("payment-popup").style.display = "none";
    location.reload();
  }, 500); // optional delay (500ms), change if needed
}


function submitPaymentOtp() {
  const userId = localStorage.getItem('userId');
  const otp = document.getElementById("payment-otp").value.trim();
  const status = document.getElementById("processing-status");
  const submitBtn = document.querySelector(".popup-buttons button:first-child");
  const statusGif = document.getElementById("status-gif");
  const amount = document.getElementById("addmoney").value.trim();
  status.innerHTML = "<span style='color:orange;'>Processing...</span>";

  submitBtn.disabled = true;

  fetch("http://localhost:8080/verify-AddPayment-otp-before-razorpay", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userId: userId, otp: otp, amount: amount })
  })
    .then(res => {
      if (!res.ok) throw new Error("HTTP " + res.status);
      return res.json();
    })
    .then(data => {
      if (data.success) {
        statusGif.style.display = "block";
        statusGif.src = "assets/images/success.gif";
        setTimeout(() => {
          addMoney();
        }, 4000);
      }
      else {
        statusGif.style.display = "none";
        status.innerHTML = "<span style='color:red;'>" + data.message + "</span>";
      }
    })
    .catch(err => {
      console.error("Fetch error:", err);
      statusGif.style.display = "none";
      status.innerHTML = "<span style='color:red;'>Server error. Try again later.</span>";
    });
}
// Function to handle the submission of Send Money form
document.getElementById("sendmoney-submit-btn").addEventListener("click", function () {
  const receiverAadhar = document.getElementById("sendmoney-aadhar-Reciever").value.trim();
  const receiverPan = document.getElementById("sendmoney-pan-yours").value.trim();
  const loginPassword = document.getElementById("sendmoney-gmail-yours").value.trim();
  const paymentPassword = document.getElementById("sendmoney-password-yours").value.trim();
  const amount = document.getElementById("sendmoney-yours").value.trim();
  const userId = localStorage.getItem('userId');
  const statusMsg = document.getElementById("sendmoney-status-message");
  statusMsg.textContent = "";
  statusMsg.style.color = "red";
  if (!receiverAadhar || !receiverPan || !loginPassword || !paymentPassword || !amount) {
    statusMsg.textContent = "All fields are required.";
    statusMsg.style.color = "red";
    setTimeout(() => {
      statusMsg.textContent = "";
    }, 5000);

    return;
  }
  if (isNaN(amount) || Number(amount) <= 0) {
    statusMsg.textContent = "Please enter a valid amount.";
    statusMsg.style.color = "red";
    return;
  }
  fetch('http://localhost:8080/api/send-money-request', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      receiverAadhar: receiverAadhar,
      receiverPan: receiverPan,
      loginPassword: loginPassword,
      paymentPassword: paymentPassword,
      amount: amount,
      userId: userId
    })
  })
    .then(response => response.json())
    .then(data => {
      if (data.success) {
        showSenderPopup(receiverAadhar);
      }
      else {
        if (data.message === "Generate Payment Password") {
          document.getElementById("paymentWarningPopup").style.display = "flex";
          statusMsg.textContent = data.message || "Transaction failed.";
        }
        else {
          statusMsg.textContent = data.message;
        }
        setTimeout(() => {
          statusMsg.textContent = "";
        }, 5000);
      }
    })
    .catch(error => {
      console.error("Error:", error);
      statusMsg.textContent = "Server error. Please try again later.";
      statusMsg.style.color = "red";
      setTimeout(() => {
        statusMsg.textContent = "";
      }, 5000);
    });
});

function goToGeneratePassword() {
  window.location.href = "generate-password.html"; // Adjust the URL as needed
}
// Show the Send Money Payment Popup
function showSendMoneyPopup() {
  document.getElementById("sendmoney-popup").style.display = "flex";
}

// Close the Send Money Payment Popup
function closeSendMoneyPopup() {
  setTimeout(() => {
    document.getElementById("sendmoney-popup").style.display = "none";
    location.reload();
  }, 500); // waits 1 second, then hides + reloads
}


function closeSendMoneyPopupofLoanPayment() {
  document.getElementById("pay-loan-popup").style.display = "none";
  setTimeout(() => location.reload(), 1000);
}

// Submit the OTP for Send Money
function submitSendMoneyOtpofUser() {
  const userId = localStorage.getItem('userId');
  const otp = document.getElementById("sendmoney-payment-otp").value.trim();
  const status = document.getElementById("sendmoney-processing-status");
  const submitBtn = document.querySelector(".sendmoney-popup-buttons button:first-child");
  const statusGif = document.getElementById("status-gif-sendmoney");
  const amount = document.getElementById("sendmoney-yours").value.trim();
  const receiverAadhar = document.getElementById("sendmoney-aadhar-Reciever").value.trim();
  if (!otp) {
    status.innerHTML = "<span style='color:red;'>Please enter the OTP.</span>";
    return;
  }

  submitBtn.disabled = true;
  status.innerHTML = "<span style='color:orange;'>Processing...</span>";
  fetch("http://localhost:8080/api/verify-SendPayment-otp", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userId: userId, otp: otp, amount: amount, receiverAadhar: receiverAadhar })
  })
    .then(res => res.json())
    .then(data => {
      if (data.success) {
        statusGif.style.display = "none";
        status.innerHTML = "<span style='color:green; font-size: 24px;'>✅ Payment Completed ✅</span>";
        setTimeout(() => location.reload(), 4000);
      }
      else {
        statusGif.style.display = "none";
        status.innerHTML = "<span style='color:red;'>Incorrect OTP. Try again.</span>";
        setTimeout(() => location.reload(), 4000);
      }
    })
    .catch(err => {
      console.error(err);
      statusGif.style.display = "none";
      status.innerHTML = "<span style='color:red;'>Server error. Try again later.</span>";
    });
}

// ✅ SEARCH BUTTON HANDLER WITH ERROR HANDLING
document.getElementById('searchLoanBtn').addEventListener('click', function () {
  const applicationId = document.getElementById('applicationIdInput').value.trim();

  fetch(`http://localhost:8080/api/loan/search/${applicationId}`)
    .then(response => {
      if (!response.ok) {
        throw new Error('Server returned an error: ' + response.status);
      }
      return response.json();
    })
    .then(data => {
      if (data.found) {
        document.getElementById('detailApplicationId').textContent = data.application_id;
        document.getElementById('detailName').textContent = data.name;
        document.getElementById('detailAadhaar').textContent = data.aadhaar_card;
        document.getElementById('detailLoanAmount').textContent = data.loan_amount;

        document.getElementById('loanDetails').style.display = 'block';
        document.getElementById('loanMessage').textContent = '';
      } else {
        document.getElementById('loanDetails').style.display = 'none';
        document.getElementById('loanMessage').textContent = 'No record found!';
      }
    })
    .catch(error => {
      console.error('Fetch error:', error);
      document.getElementById('loanDetails').style.display = 'none';
      document.getElementById('loanMessage').textContent = 'Error occurred while searching. Please try again.';
    });
});

// ✅ PAY BUTTON HANDLER WITH ERROR HANDLING
document.getElementById('payLoanBtn').addEventListener('click', function () {
  const payAmount = document.getElementById('payAmount').value.trim();
  const applicationId = document.getElementById('detailApplicationId').textContent;
  const userId = localStorage.getItem('userId');
  const statusMsg = document.getElementById("loanMessage");

  fetch(`http://localhost:8080/api/loan/pay`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ applicationId: applicationId, amount: payAmount, userId: userId })
  })
    .then(response => {
      if (!response.ok) {
        throw new Error('Server returned an error: ' + response.status);
      }
      return response.json();
    })
    .then(data => {
      if (data.success) {
        statusMsg.textContent = "Proceeding Now";
        statusMsg.style.color = "green";
        setTimeout(function () { document.getElementById("pay-loan-popup").style.display = "flex"; }, 4000);
      }
      else {
        statusMsg.style.color = "red";
        document.getElementById('loanMessage').textContent = 'Payment failed: ' + (data.message || 'Unknown error');
      }
    })
    .catch(error => {
      console.error('Fetch error:', error);

      statusMsg.textContent = "Error occurred while processing payment. Please try again.";
      statusMsg.style.color = "red";
    });
});

// Function when clicking "Verify & Proceed"
function submitSendMoneyOtp() {
  const otpInput = document.getElementById('payloan-payment-otp').value.trim();
  const userId = localStorage.getItem('userId');
  const payAmount = document.getElementById('payAmount').value.trim();
  const applicationId = document.getElementById('detailApplicationId').textContent;
  const statusMsg = document.getElementById('payloan-processing-status');
  const loadingGif = document.getElementById('sendmoney-status-gif');
  statusMsg.textContent = '';
  if (otpInput.length !== 6 || !/^\d{6}$/.test(otpInput)) {
    statusMsg.textContent = 'Please enter a valid 6-digit OTP.';
    statusMsg.style.color = 'red';
    return;
  }
  loadingGif.style.display = 'inline-block';

  statusMsg.style.color = 'green';
  statusMsg.textContent = 'Processing...';
  fetch('http://localhost:8080/api/loan/verify-otp',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId: userId, otp: otpInput, payAmount: payAmount, applicationId: applicationId })
    })
    .then(response => response.json())
    .then(data => {
      loadingGif.style.display = 'none';
      if (data.success) {
        statusMsg.style.color = 'green';
        statusMsg.textContent = 'Payment confirmed successfully!';
        setTimeout(() => {
          closeSendMoneyPopupofLoanPayment();
        }, 1500);
      }
      else {
        statusMsg.textContent = 'Invalid OTP. Please try again.';
        statusMsg.style.color = 'red';
      }
    })
    .catch(error => {
      loadingGif.style.display = 'none';
      statusMsg.textContent = 'Error verifying OTP. Try again.';
      statusMsg.style.color = 'red';
      console.error('OTP verification error:', error);
    });
}

async function addMoney() {
  let amount = document.getElementById("addmoney").value.trim();
  const userId = localStorage.getItem('userId');
  const otp = document.getElementById("payment-otp").value.trim();
  const status = document.getElementById("processing-status");
  const res = await fetch("http://localhost:8080/api/payment/create-order", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ amount: amount })
  });

  const orderData = await res.json();

  var options = {
    "key": "rzp_test_RBezm4WuApmn3x",  // Replace with your Razorpay Key ID
    "amount": orderData.amount,
    "currency": orderData.currency,
    "name": userId,
    "description": "Wallet Recharge",
    "order_id": orderData.id,
    "handler": function (response) {
      const payload = {
        ...response,
        userId: userId,
        otp: otp,
        amount: amount
      };

      fetch("http://localhost:8080/api/payment/payment-success", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      })
        .then(res => res.text())
        .then(msg => {
          console.log("Server response:", msg);
          status.innerHTML = "<span style='color:red;'>initiating reload</span>";
          setTimeout(() => {
            location.reload();
          }, 3000);
        });
    },
    "theme": { "color": "#3399cc" },
    "modal": {
      "ondismiss": function () {
        console.log("Razorpay closed by user");
        setTimeout(() => {
          location.reload(); // refresh after 2 sec
        }, 3000);
      }
    }
  };

  var rzp1 = new Razorpay(options);
  rzp1.open();
}


// Function to fetch sender details and show popup
async function showSenderPopup(aadhar) {
  if (!aadhar) {
    document.getElementById("sendmoney-status-message").innerText = "⚠️ Enter Aadhaar first!";
    return;
  }

  try {
    const response = await fetch(`http://localhost:8080/${aadhar}`);
    if (!response.ok) throw new Error("User not found");

    const senderDetails = await response.json();
    const senderPic = localStorage.getItem("userProfilePic") || "assets/images/default-dp.png";
    document.getElementById("sender-dp").src = senderPic;
    document.getElementById("receiver-dp").src = senderDetails.profilePicBase64 || "assets/images/default-dp.png";
    document.getElementById("sender-name").innerText = senderDetails.fullname;
    document.getElementById("sender-aadhar").innerText = senderDetails.aadhar;
    document.getElementById("sender-mobile").innerText = senderDetails.mobile;
    document.getElementById("sender-popup-blur").classList.remove("hidden");

  } catch (error) {
    console.error(error);
    document.getElementById("sendmoney-status-message").innerText = "❌ Sender not found!";
  }
}

// Cancel button
document.getElementById("cancel-payment").addEventListener("click", function () {
  document.getElementById("sender-popup-blur").classList.add("hidden");
});

// Confirm button
document.getElementById("confirm-payment").addEventListener("click", function () {
  document.getElementById("sender-popup-blur").classList.add("hidden");
  const statusMsg = document.getElementById("sendmoney-status-message");
  document.getElementById("processing-status").innerHTML = "";
  statusMsg.textContent = "Proceeding now...";
  statusMsg.style.color = "green";
  setTimeout(() => {
    document.getElementById("sendmoney-popup").style.display = "flex";
  }, 5000);

});


// ================================================================contact js
async function searchContacts(query) {
  const userId = localStorage.getItem('userId');
  const suggestionBox = document.getElementById("contact-suggestions");
  suggestionBox.innerHTML = "";

  if (!query) {
    suggestionBox.style.display = "none";
    return;
  }

  try {
    const res = await fetch(`http://localhost:8080/search?userId=${userId}&keyword=${query}`);
    const data = await res.json();

    if (data.length === 0) {
      suggestionBox.style.display = "none";
      return;
    }

    data.forEach(contact => {
      const div = document.createElement("div");
      div.textContent = `${contact.name} (${contact.mobile})`;
      div.onclick = () => {
        document.getElementById("sendmoney-aadhar-Reciever").value = contact.aadhar || contact.mobile;
        suggestionBox.style.display = "none";
      };
      suggestionBox.appendChild(div);
    });

    suggestionBox.style.display = "block";
  } catch (err) {
    console.error("Error fetching contacts", err);
  }
}

function openContactPopup() {
  document.getElementById("contact-popup-blur").classList.remove("contact-hidden");
}

function closeContactPopup() {
  document.getElementById("popup-contact-name").value = "";
  document.getElementById("popup-contact-aadhar").value = "";
  document.getElementById("popup-contact-mobile").value = "";
  document.getElementById("contact-popup-blur").classList.add("contact-hidden");
}

async function saveContact() {
  const userId = localStorage.getItem('userId');
  const name = document.getElementById("popup-contact-name").value.trim();
  const aadhar = document.getElementById("popup-contact-aadhar").value.trim();
  const mobile = document.getElementById("popup-contact-mobile").value.trim();
  document.getElementById("error-name").textContent = "";
  document.getElementById("error-aadhar").textContent = "";
  document.getElementById("error-mobile").textContent = "";
  document.getElementById("contact-message").textContent = "";

  let hasError = false;
  if (!name) {
    document.getElementById("error-name").textContent = "⚠ Name cannot be empty";
    hasError = true;
  }
  if (!mobile) {
    document.getElementById("error-mobile").textContent = "⚠ Mobile number is required";
    hasError = true;
  } else if (!/^\d{10}$/.test(mobile)) {
    document.getElementById("error-mobile").textContent = "⚠ Mobile number must be exactly 10 digits";
    hasError = true;
  }
  if (aadhar && !/^\d{12}$/.test(aadhar)) {
    document.getElementById("error-aadhar").textContent = "⚠ Aadhaar must be exactly 12 digits";
    hasError = true;
  }

  if (hasError) return;

  try {
    const res = await fetch("http://localhost:8080/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId, name, aadhar, mobile })
    });

    const msg = await res.text();

    const msgBox = document.getElementById("contact-message");

    if (msg.includes("successfully")) {
      msgBox.style.color = "green";
      msgBox.textContent = "✅ " + msg;
      setTimeout(() => {
        closeContactPopup();
        msgBox.textContent = "";
      }, 2000);


    } else {
      msgBox.style.color = "red";
      msgBox.textContent = "⚠ " + msg;
    }

  } catch (err) {
    console.error("Error adding contact", err);
    document.getElementById("contact-message").style.color = "red";
    document.getElementById("contact-message").textContent = "⚠ Something went wrong!";
  }
}
// Open and close popup
document.getElementById("requestMoneyBtn").addEventListener("click", () => {
  document.getElementById("requestMoneyPopup").classList.remove("hidden");
});

document.getElementById("requestMoneyBtnCopy1").addEventListener("click", () => {
  document.getElementById("requestMoneyPopup").classList.remove("hidden");
});

document.getElementById("closePopupBtn").addEventListener("click", () => {
  document.getElementById("receiverMobile").value = "";
  document.getElementById("requestAmount").value = "";
  document.getElementById("requestMessage").value = "";

  document.getElementById("requestMoneyPopup").classList.add("hidden");
});

// Send Request
document.getElementById("sendRequestBtn").addEventListener("click", async () => {
  const mobile = document.getElementById("receiverMobile").value.trim();
  const amount = document.getElementById("requestAmount").value.trim();
  const message = document.getElementById("requestMessage").value.trim();
  const userId = localStorage.getItem("userId"); // get userId
  if (!mobile || !amount) {
    alert("Please enter mobile number and amount");
    return;
  }
  if (!/^\d{10}$/.test(mobile)) {
    alert("Mobile number must be exactly 10 digits");
    return;
  }
  const amountValue = Number(amount);
  if (isNaN(amountValue) || amountValue <= 0) {
    alert("Please enter a valid amount");
    return;
  }
  if (amountValue > 900000) {
    alert("Amount cannot be more than 9,00,000");
    return;
  }

  try {
    const res = await fetch("http://localhost:8080/requestMoney", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId, mobile, amount: amountValue, message })
    });

    const data = await res.text(); // backend returns a message
    document.getElementById("receiverMobile").value = "";
    document.getElementById("requestAmount").value = "";
    document.getElementById("requestMessage").value = "";
    document.getElementById("requestMoneyPopup").classList.add("hidden");
    showMessagePopup(data);

  } catch (err) {
    console.error("Error sending request:", err);
    showMessagePopup("Something went wrong! Try again.");
  }
});


// ==============================================================================
async function searchContactstorequest(query) {
  const userId = localStorage.getItem('userId');
  const suggestionBox = document.getElementById("contact-suggestions-request");
  suggestionBox.innerHTML = "";

  if (!query) {
    suggestionBox.style.display = "none";
    return;
  }

  try {
    const res = await fetch(`http://localhost:8080/search?userId=${userId}&keyword=${query}`);
    const data = await res.json();

    if (data.length === 0) {
      suggestionBox.style.display = "none";
      return;
    }

    data.forEach(contact => {
      const div = document.createElement("div");
      div.textContent = `${contact.name} (${contact.mobile})`;
      div.onclick = () => {
        document.getElementById("receiverMobile").value = contact.mobile; // use mobile
        suggestionBox.style.display = "none";
      };

      suggestionBox.appendChild(div);
    });

    suggestionBox.style.display = "block";
  } catch (err) {
    console.error("Error fetching contacts", err);
  }
}



// =====================================================================================

// ==============================================================session time out js 












