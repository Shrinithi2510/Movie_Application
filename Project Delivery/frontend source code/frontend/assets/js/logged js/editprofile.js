// ---------------------------------------------------------------------------Password btn save button
document.getElementById('savePasswordBtn').addEventListener('click', () => {
    const oldPassword = document.getElementById('oldPassword').value;
    const newPassword = document.getElementById('newPassword').value;
    const userId = localStorage.getItem('userId');
    const passwordUpdateMsg = document.getElementById("passwordUpdateMsg");

    if (!oldPassword || !newPassword) {
        passwordUpdateMsg.style.display = "block";
        passwordUpdateMsg.style.color = "red";
        passwordUpdateMsg.textContent = "Please fill both old and new password.";
        setTimeout(() => {
            passwordUpdateMsg.style.display = "none";
            passwordUpdateMsg.textContent = "";
        }, 3000);
        return;
    }

    fetch('http://localhost:8080/api/user/update-password',
        {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                userId,
                oldPassword,
                newPassword
            })
        })
        .then(response => response.json())
        .then(data => {
            passwordUpdateMsg.style.display = "block";
            if (data.success) {
                passwordUpdateMsg.style.color = "green";
                passwordUpdateMsg.textContent = "Proceeding....";
                setTimeout(() => {
                    document.getElementById('otp-popup').classList.remove('hidden');
                }, 3000);
            }
            else {
                passwordUpdateMsg.style.color = "red";
                passwordUpdateMsg.textContent = data.message;
                setTimeout(() => {
                    passwordUpdateMsg.style.display = "none";
                    passwordUpdateMsg.textContent = "";
                }, 3000);
            }
        })
        .catch(err => {
            alert("Server down 🛜 - Try again Later")
            console.error('Error:', err);
        });
});


// ---------------------------------------------------------------------------Generate payment password save button
document.getElementById('saveGeneratePasswordBtn').addEventListener('click', () => {
    const generatedpassword = document.getElementById('generatepaymentpassword').value;
    const userId = localStorage.getItem('userId');
    const paymentUpdateMsg = document.getElementById("paymentPwdMsg");


    if (!generatedpassword || !userId) {
        paymentUpdateMsg.style.display = "block";
        paymentUpdateMsg.style.color = "red";
        paymentUpdateMsg.textContent = "Please fill the new Payment Password.";
        setTimeout(() => {
            paymentUpdateMsg.style.display = "none";
            paymentUpdateMsg.textContent = "";
        }, 3000);
        return;
    }

    fetch('http://localhost:8080/api/user/generate-payment-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            userId,
            generatedpassword
        })
    })
        .then(response => response.json())
        .then(data => {
            paymentUpdateMsg.style.display = "block";
            if (data.success) {
                paymentUpdateMsg.style.color = "green";
                paymentUpdateMsg.textContent = "Proceeding....";
                setTimeout(() => {
                    document.getElementById('generatepaymentpasswordpopup').classList.remove('hidden');
                }, 3000);

            }
            else {
                paymentUpdateMsg.style.color = "red";
                paymentUpdateMsg.textContent = data.message;
                setTimeout(() => {
                    paymentUpdateMsg.style.display = "none";
                    paymentUpdateMsg.textContent = "";
                }, 3000);
            }
        })
        .catch(err => {
            alert("Server down 🛜 - Try again Later")
            console.error('Error:', err);
        });
});

document.getElementById('saveMobileBtn').addEventListener('click', () => {
    const oldMobile = document.getElementById('oldMobile').value;
    const newMobile = document.getElementById('newMobile').value;
    const userId = localStorage.getItem('userId');
    const mobileUpdateMsg = document.getElementById("mobileUpdateMsg");


    if (!oldMobile || !newMobile) {

        mobileUpdateMsg.style.display = "block";
        mobileUpdateMsg.style.color = "red";
        mobileUpdateMsg.textContent = "Please fill both old and new Mobile Number.";
        setTimeout(() => {
            mobileUpdateMsg.style.display = "none";
            mobileUpdateMsg.textContent = "";
        }, 3000);
        return;
    }

    fetch('http://localhost:8080/api/user/update-mobile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            userId,
            oldMobile,
            newMobile
        })
    })
        .then(response => response.json())
        .then(data => {
            mobileUpdateMsg.style.display = "block";
            if (data.success) {

                mobileUpdateMsg.style.color = "green";
                mobileUpdateMsg.textContent = "Proceeding....";
                setTimeout(() => {
                    document.getElementById('otp-popup1').classList.remove('hidden');
                }, 3000);
            }
            else {
                mobileUpdateMsg.style.color = "red";
                mobileUpdateMsg.textContent = data.message;
                setTimeout(() => {
                    mobileUpdateMsg.style.display = "none";
                    mobileUpdateMsg.textContent = "";
                }, 3000);
            }
        })
        .catch(err => {
            alert("Server down 🛜 - Try again Later")
            console.error('Error:', err);
        });
});

document.getElementById('saveAddressBtn').addEventListener('click', () => {
    const addresshome = document.getElementById('newAddress').value;
    const userId = localStorage.getItem('userId');
    const addressUpdateMsg = document.getElementById("addressUpdateMsg");

    if (!addresshome || !userId) {
        addressUpdateMsg.style.display = "block";
        addressUpdateMsg.style.color = "red";
        addressUpdateMsg.textContent = "Please fill the Original Address";
        setTimeout(() => {
            addressUpdateMsg.style.display = "none";
            addressUpdateMsg.textContent = "";
        }, 3000);
        return;
    }

    fetch('http://localhost:8080/api/user/update-address',
        {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                addresshome,
                userId
            })
        })
        .then(response => response.json())
        .then(data => {
            addressUpdateMsg.style.display = "block";
            if (data.success) {
                addressUpdateMsg.style.color = "green";
                addressUpdateMsg.textContent = "Proceeding....";
                setTimeout(() => {
                    document.getElementById('otp-popup2').classList.remove('hidden');
                }, 3000);

            }
            else {
                addressUpdateMsg.style.color = "red";
                addressUpdateMsg.textContent = data.message;
                setTimeout(() => {
                    addressUpdateMsg.style.display = "none";
                    addressUpdateMsg.textContent = "";
                }, 3000);

            }
        })
        .catch(err => {
            alert("Server down 🛜 - Try again Later")
            console.error('Error:', err);

        });
});


// --------------------------------------------------------------------------profile pic btn save button
document.getElementById("saveProfilePicBtn").addEventListener("click", () => {
    const profilePicInput = document.getElementById("profilePic");

    if (profilePicInput.files.length === 0) {
        alert("Please choose a profile image.");
        return;
    }

    const file = profilePicInput.files[0];

    // Check file size (1 MB max)
    const maxSizeInBytes = 1 * 1024 * 1024; // 1 MB
    if (file.size > maxSizeInBytes) {
        alert("Please select a smaller image (max 1 MB).");
        return;
    }

    const formData = new FormData();
    const userId = localStorage.getItem('userId');
    formData.append("userId", userId);
    formData.append("profilePic", file);

    fetch("http://localhost:8080/api/profile/updateProfilePic", {
        method: "POST",
        body: formData
    })
    .then(res => {
        if (res.ok) {
            alert("Profile Pic updated successfully (Requesting Reload 🔃)");
            setTimeout(() => location.reload(), 1000); // or redirect
        } else {
            throw new Error("Failed to update profile picture.");
        }
    })
    .catch(err => {
        alert("Server down 🛜 - Try again Later");
        console.log(err);
    });
});




// --------------------------------------------------------------------------camera profile pic btn save button
let video = document.getElementById('cameraPreview');
let canvas = document.getElementById('snapshotCanvas');
let startBtn = document.getElementById('startCameraBtn');
let snapBtn = document.getElementById('takeSnapshotBtn');
let uploadBtn = document.getElementById('uploadSnapshotBtn');
let stream = null;

// Start camera
startBtn.onclick = async function () {
    stream = await navigator.mediaDevices.getUserMedia({ video: true });
    video.srcObject = stream;
    video.style.display = 'block';
    snapBtn.style.display = 'inline-block';
};

// Take snapshot
snapBtn.onclick = function () {
    canvas.getContext('2d').drawImage(video, 0, 0, canvas.width, canvas.height);
    video.style.display = 'none';
    canvas.style.display = 'block';
    snapBtn.style.display = 'none';
    uploadBtn.style.display = 'inline-block';
    stream.getTracks().forEach(track => track.stop());
};

// Start camera
startBtn.onclick = async function () {
    stream = await navigator.mediaDevices.getUserMedia({ video: true });
    video.srcObject = stream;
    video.style.display = 'block';
    snapBtn.style.display = 'inline-block';

    const note = document.getElementById("showthenotesofcamera");
    note.style.display = 'block';
    setTimeout(() => {
        if (stream) {
            stream.getTracks().forEach(track => track.stop());
            video.style.display = 'none';
            snapBtn.style.display = 'none';
        }
        note.style.display = 'none';
    }, 15000);
};



// Upload snapshot to backend
uploadBtn.onclick = function () {
    const userId = localStorage.getItem('userId'); // get from localStorage

    if (!userId) {
        showAlert("User ID not found in localStorage.", true);
        return;
    }

    canvas.toBlob(async function (blob) {
        const formData = new FormData();
        formData.append('profilePic', blob, 'camera-image.jpg');
        formData.append('userId', userId);

        try {
            const response = await fetch('http://localhost:8080/api/profile/updateProfilePic', {
                method: 'POST',
                body: formData
            });

            const result = await response.text();

            if (response.ok) {
                showAlert(result, false); // success
                setTimeout(() => location.reload(), 3000); // or redirect

            } else {
                showAlert(result || "Something went wrong.", true); // error
            }
        } catch (err) {
            showAlert("Server down. Try again later.", true);
        }
    }, 'image/jpeg');
};

// Show alert message
function showAlert(message, isError) {
    const msgDiv = document.getElementById('profileUpdateMessage');
    msgDiv.innerText = message;
    msgDiv.style.backgroundColor = isError ? '#f8d7da' : '#d4edda';
    msgDiv.style.color = isError ? '#721c24' : '#155724';
    msgDiv.style.borderColor = isError ? '#f5c6cb' : '#c3e6cb';
    msgDiv.style.display = 'block';
}

// -----------------------------------------------------------------------sennding data to backend (email old and new)
document.getElementById("saveEmailBtn").addEventListener("click", () => {
    const oldEmail = document.getElementById("oldEmail").value;
    const newEmail = document.getElementById("newEmail").value;
    localStorage.setItem("newEmail", newEmail);
    const userId = localStorage.getItem('userId');
    const emailUpdateMsg = document.getElementById("emailUpdateMsg");

    if (oldEmail === '' || newEmail === '') {
        emailUpdateMsg.style.display = "block";
        emailUpdateMsg.style.color = "red";
        emailUpdateMsg.textContent = "Please fill in both old and new email fields.";
        setTimeout(() => {
            emailUpdateMsg.style.display = "none";
            emailUpdateMsg.textContent = "";
        }, 3000);
        return;
    }

    fetch('http://localhost:8080/api/email/change-email-request', {
        method: 'POST',
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ oldEmail, newEmail, userId }),
    })
        .then(response => response.json())
        .then(data => {
            emailUpdateMsg.style.display = "block";
            if (data.success) {
                emailUpdateMsg.style.color = "green";
                emailUpdateMsg.textContent = "Proceeding....";
                setTimeout(() => {
                    document.getElementById("popup-blur").style.display = "flex";
                    localStorage.setItem("storedEmail", newEmail);
                }, 3000);
            } else {
                emailUpdateMsg.style.color = "red";
                emailUpdateMsg.textContent = data.message || "Something went wrong.";
                setTimeout(() => {
                    emailUpdateMsg.style.display = "none";
                    emailUpdateMsg.textContent = "";
                }, 3000);
            }
        })
        .catch(err => {
            emailUpdateMsg.style.display = "block";
            emailUpdateMsg.style.color = "red";
            emailUpdateMsg.textContent = "Error: " + err.message;
            setTimeout(() => {
                emailUpdateMsg.style.display = "none";
                emailUpdateMsg.textContent = "";
            }, 3000);
        });
});


// --------------------------------------------------------------------------take action  btn save button
document.getElementById('submitActionBtn').addEventListener('click', () => {
    const action = document.getElementById('accountAction').value;
    const userId = localStorage.getItem('userId');
    const takeUpdateMsg = document.getElementById("actionUpdateMsg");

    if (!action || !userId) {
        takeUpdateMsg.style.display = "block";
        takeUpdateMsg.style.color = "red";
        takeUpdateMsg.textContent = "Please Choose the option to take Immediate Actions !.";
        setTimeout(() => {
            takeUpdateMsg.style.display = "none";
            takeUpdateMsg.textContent = "";
        }, 3000);
        return;
    }

    fetch('http://localhost:8080/api/user/update-takeaction',
        {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                userId,
                action
            })
        })
        .then(response => response.json())
        .then(data => {
            takeUpdateMsg.style.display = "block";
            if (data.success) {
                takeUpdateMsg.style.color = "green";
                takeUpdateMsg.textContent = "Proceeding....";
                setTimeout(() => {
                    document.getElementById('otp-popup4').classList.remove('hidden');
                }, 3000);

            }
            else {
                takeUpdateMsg.style.color = "red";
                takeUpdateMsg.textContent = data.message || "Something went wrong.";
                setTimeout(() => {
                    takeUpdateMsg.style.display = "none";
                    takeUpdateMsg.textContent = "";
                }, 3000);
            }
        })
        .catch(err => {
            alert("Server down 🛜 - Try again Later")
            console.error('Error:', err);
        });
});
// Hide the popup
function closePopupofTakeActionCamera() {
    document.getElementById('faceVerificationPopup').style.display = 'none';
    setTimeout(() => location.reload(), 2000);
}

function closePopupofTakeAction() {
    document.getElementById('otp-popup4').style.display = 'none';

}
// --------------------------------------------------------------------------edit profile button on add money js
function goToGeneratePassword() {
    document.querySelectorAll('.box').forEach(box => box.style.display = 'none');
    document.getElementById('edit-profile').style.display = 'block';
    const targetElement = document.getElementById('generatepaymentpassword');
    if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
        targetElement.focus();
    }
}

// --------------------------------------------------------------------------date and time  js
function updateDateTime() {
    const now = new Date();
    const dateTimeString = now.toLocaleString('en-IN', {
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
        timeZone: 'Asia/Kolkata'
    });
    document.getElementById("date-time").textContent = dateTimeString;
}

setInterval(updateDateTime, 1000); // Update every second
updateDateTime(); // Initial call

// Open Popup
function openRequestPopup() {
    document.getElementById("request-popup-blur").style.display = "flex";
}

// Close Popup
function closeRequestPopup() {
    document.getElementById("request-popup-blur").style.display = "none";
}

// Attach after DOM is ready
document.addEventListener("DOMContentLoaded", function () {
    const openBtn = document.getElementById("open-request-btn");
    if (openBtn) {
        openBtn.addEventListener("click", openRequestPopup);
    }
});
$('.order').click(function () {
    let button = $(this);

    if (!button.hasClass('animate')) {
        button.addClass('animate');
        setTimeout(() => {
            button.removeClass('animate');
        }, 10000); // reset after 10s
    }
});
