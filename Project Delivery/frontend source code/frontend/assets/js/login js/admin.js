document.getElementById('dashboard-btn').addEventListener('click', function () {
    showSection('dashboard');
});

document.getElementById('user-management-btn').addEventListener('click', function () {
    showSection('user-management');
});

document.getElementById('transaction-management-btn').addEventListener('click', function () {
    showSection('transaction-management');
});

document.getElementById('profile-management-btn').addEventListener('click', function () {
    showSection('profile-management');
});

document.getElementById('settings-btn').addEventListener('click', function () {
    showSection('settings');
});

document.getElementById('Notification-btn').addEventListener('click', function () {
    showSection('Notification-box');
});

document.getElementById('check-status-btn').addEventListener('click', function () {
    showSection('check-loan-status-box');
});
document.getElementById('pay-loan-btn').addEventListener('click', function () {
    showSection('Pay-Loan-box');
});

// Function to hide all sections and show the selected one
function showSection(sectionId) {
    const sections = document.querySelectorAll('.box');
    sections.forEach(function (section) {
        section.style.display = 'none';
    });
    document.getElementById(sectionId).style.display = 'block';
}
document.getElementById("edit-profile-btn").addEventListener("click", () => {
    hideAllSections();
    document.getElementById("edit-profile").style.display = "block";
});

function hideAllSections() {
    const sections = document.querySelectorAll(".box");
    sections.forEach(section => section.style.display = "none");
}

document.getElementById("logout-btn").addEventListener("click", () => {
    const popup = document.getElementById("logout-popup-blur");
    popup.classList.remove("hidden");
    localStorage.clear();
    setTimeout(() => {
        window.location.replace("index.html");
    }, 5000);
});

window.addEventListener("DOMContentLoaded", () => {
    if (sessionStorage.getItem("showLoginPopup") === "true") {
        const popup = document.getElementById("login-popup-blur");
        popup.classList.remove("hidden");
        setTimeout(() => {
            popup.classList.add("hidden");
            sessionStorage.removeItem("showLoginPopup");
        }, 10000);
    }
});



// Initialize by showing the Dashboard content
showSection('dashboard');




// ===================================================================Network speed 
async function checkNetworkSpeed() {
    const speedElement = document.getElementById("network-speed");

    const imageUrl = "assets/images/SafeBharat Bank Logo Design.png"; // local file
    const fileSizeInBytes = 50000; // actual size of test.jpg in bytes

    const startTime = new Date().getTime();

    try {
        const response = await fetch(imageUrl + "?cacheBust=" + Math.random());
        await response.blob();
        const endTime = new Date().getTime();

        const duration = (endTime - startTime) / 1000; // seconds
        const bitsLoaded = fileSizeInBytes * 8;
        const speedMbps = (bitsLoaded / duration / (1024 * 1024)).toFixed(2);

        speedElement.textContent = `🌐 ${speedMbps} Mbps`;
    } catch (error) {
        speedElement.textContent = "⚠️ Network error";
    }
}


// Run once on page load
checkNetworkSpeed();

// Update every 30 sec
setInterval(checkNetworkSpeed, 3000);


// ==================================================================
