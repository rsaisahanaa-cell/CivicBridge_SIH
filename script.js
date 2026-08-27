/* =========================================
   CIVICBRIDGE
   MAIN JAVASCRIPT
========================================= */


/* =========================================
   GLOBAL VARIABLES
========================================= */

let currentPage = "dashboard";

let currentLanguage = "en";

let currentToken = "A-047";

let procurementStep = 3;

let toastTimeout;


/* =========================================
   PAGE NAVIGATION
========================================= */

const navItems = document.querySelectorAll(".nav-item[data-page]");

const pages = document.querySelectorAll(".page");

const pageHeading = document.getElementById("pageHeading");


const pageTitles = {

    dashboard: "Farmer Dashboard",

    centres: "Find Procurement Centre",

    token: "Digital Token",

    tracking: "Track Procurement",

    notifications: "Notifications",

    admin: "Centre Dashboard"

};


navItems.forEach(item => {

    item.addEventListener("click", () => {

        const page = item.dataset.page;

        showPage(page);

    });

});


function showPage(pageName) {

    currentPage = pageName;


    pages.forEach(page => {

        page.classList.remove("active");

    });


    const targetPage = document.getElementById(pageName);

    if (targetPage) {

        targetPage.classList.add("active");

    }


    navItems.forEach(item => {

        item.classList.remove("active");

    });


    const activeNav = document.querySelector(
        `.nav-item[data-page="${pageName}"]`
    );


    if (activeNav) {

        activeNav.classList.add("active");

    }


    pageHeading.textContent =
        pageTitles[pageName] || "CivicBridge";


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });


    closeMobileSidebar();

}


/* =========================================
   MOBILE SIDEBAR
========================================= */

const mobileMenu =
    document.getElementById("mobileMenu");

const sidebar =
    document.getElementById("sidebar");


mobileMenu.addEventListener("click", () => {

    sidebar.classList.toggle("mobile-open");

});


function closeMobileSidebar() {

    sidebar.classList.remove("mobile-open");

}


/* =========================================
   TOAST SYSTEM
========================================= */

function showToast(message, title = "Success") {

    const toast =
        document.getElementById("toast");

    const toastMessage =
        document.getElementById("toastMessage");

    const toastTitle =
        document.getElementById("toastTitle");


    toastTitle.textContent = title;

    toastMessage.textContent = message;


    toast.classList.add("show");


    clearTimeout(toastTimeout);


    toastTimeout = setTimeout(() => {

        hideToast();

    }, 3500);

}


function hideToast() {

    document
        .getElementById("toast")
        .classList.remove("show");

}


/* =========================================
   CENTRE SELECTION
========================================= */

function selectCentre(centreName) {

    const tokenCentre =
        document.getElementById("tokenCentre");


    if (tokenCentre) {

        tokenCentre.value = centreName;

    }


    showPage("token");


    showToast(
        `${centreName} selected. Complete the details to generate your token.`,
        "Centre Selected"
    );

}


/* =========================================
   DIGITAL TOKEN GENERATION
========================================= */

const tokenForm =
    document.getElementById("tokenForm");


tokenForm.addEventListener("submit", function(event) {

    event.preventDefault();


    const centre =
        document.getElementById("tokenCentre").value;


    const date =
        document.getElementById("tokenDate").value;


    if (!centre || !date) {

        showToast(
            "Please complete all required details.",
            "Missing Information"
        );

        return;

    }


    /*
       Generate a demo token.

       In a real implementation this would
       come from a backend queue system.
    */

    const tokenNumber =
        Math.floor(Math.random() * 50) + 50;


    currentToken =
        "A-" + tokenNumber;


    document.getElementById(
        "ticketNumber"
    ).textContent = currentToken;


    document.getElementById(
        "dashboardToken"
    ).textContent = currentToken;


    document.getElementById(
        "trackingToken"
    ).textContent = currentToken;


    const shortCentre =
        centre
            .replace(" Procurement Centre", "")
            .replace(" Centre", "");


    document.getElementById(
        "ticketCentrePreview"
    ).textContent = shortCentre;


    const formattedDate =
        formatDate(date);


    document.getElementById(
        "ticketDatePreview"
    ).textContent = formattedDate;


    const waitTime =
        calculateWaitTime(centre);


    document.getElementById(
        "ticketWait"
    ).textContent = waitTime + " min";


    document.getElementById(
        "dashboardWait"
    ).textContent = waitTime + " min";


    showToast(
        `Your digital token ${currentToken} has been generated.`,
        "Token Generated"
    );


    showPage("tracking");

});


/* =========================================
   WAITING TIME PREDICTION
========================================= */

function calculateWaitTime(centre) {

    const waitTimes = {

        "Kanchipuram Procurement Centre": 38,

        "Walajabad Procurement Centre": 84,

        "Sriperumbudur Procurement Centre": 22

    };


    return waitTimes[centre] || 35;

}


/* =========================================
   DATE FORMATTER
========================================= */

function formatDate(dateString) {

    if (!dateString) {

        return "Today";

    }


    const date =
        new Date(dateString);


    return date.toLocaleDateString(
        "en-IN",
        {
            day: "numeric",
            month: "short",
            year: "numeric"
        }
    );

}


/* =========================================
   DEFAULT DATE
========================================= */

function setDefaultDate() {

    const dateInput =
        document.getElementById("tokenDate");


    if (!dateInput) return;


    const today =
        new Date();


    const year =
        today.getFullYear();


    const month =
        String(today.getMonth() + 1)
            .padStart(2, "0");


    const day =
        String(today.getDate())
            .padStart(2, "0");


    dateInput.min =
        `${year}-${month}-${day}`;


    dateInput.value =
        `${year}-${month}-${day}`;

}


setDefaultDate();


/* =========================================
   CENTRE SEARCH
========================================= */

function searchCentres() {

    const query =
        document.getElementById(
            "centreSearch"
        ).value
        .toLowerCase()
        .trim();


    const centres =
        document.querySelectorAll(
            ".large-centre-card"
        );


    centres.forEach(centre => {

        const text =
            centre.textContent
                .toLowerCase();


        if (text.includes(query)) {

            centre.style.display = "";

        } else {

            centre.style.display = "none";

        }

    });

}


/* =========================================
   CENTRE FILTERS
========================================= */

function filterCentres(filter, clickedButton) {

    const buttons =
        document.querySelectorAll(".filter");


    buttons.forEach(button => {

        button.classList.remove("active");

    });


    clickedButton.classList.add("active");


    const centres =
        document.querySelectorAll(
            ".large-centre-card"
        );


    centres.forEach(centre => {

        const status =
            centre.dataset.status;

        const wait =
            Number(centre.dataset.wait);


        if (filter === "all") {

            centre.style.display = "";

        }

        else if (filter === "open") {

            centre.style.display =
                status === "open"
                    ? ""
                    : "none";

        }

        else if (filter === "low") {

            centre.style.display =
                wait <= 40
                    ? ""
                    : "none";

        }

    });

}


/* =========================================
   LOCATION DEMO
========================================= */

function useLocation() {

    if (!navigator.geolocation) {

        showToast(
            "Location services are not supported by this browser.",
            "Location Unavailable"
        );

        return;

    }


    navigator.geolocation.getCurrentPosition(

        function(position) {

            showToast(
                "Your location has been detected. Showing nearby centres.",
                "Location Detected"
            );

        },

        function() {

            showToast(
                "Location permission was not granted. Demo centres are still available.",
                "Location Access"
            );

        }

    );

}


/* =========================================
   NOTIFICATIONS
========================================= */

function markNotificationsRead() {

    const unread =
        document.querySelectorAll(
            ".notification.unread"
        );


    unread.forEach(notification => {

        notification.classList.remove("unread");


        const dot =
            notification.querySelector(
                ".unread-dot"
            );


        if (dot) {

            dot.remove();

        }

    });


    const count =
        document.querySelector(
            ".notification-count"
        );


    if (count) {

        count.textContent = "0";

        count.style.display = "none";

    }


    showToast(
        "All notifications have been marked as read.",
        "Notifications Updated"
    );

}


/* =========================================
   PROCUREMENT PROGRESS
========================================= */

function simulateProgress() {

    procurementStep++;


    if (procurementStep > 5) {

        procurementStep = 5;

    }


    updateProcurementUI();


}


function updateProcurementUI() {

    const trackSteps =
        document.querySelectorAll(
            ".track-step"
        );


    const trackLines =
        document.querySelectorAll(
            ".track-line"
        );


    trackSteps.forEach((step, index) => {

        step.classList.remove(
            "completed",
            "active"
        );


        if (index + 1 < procurementStep) {

            step.classList.add("completed");

        }

        else if (index + 1 === procurementStep) {

            step.classList.add("active");

        }

    });


    trackLines.forEach((line, index) => {

        line.classList.remove(
            "completed",
            "active"
        );


        if (index + 1 < procurementStep) {

            line.classList.add("completed");

        }

        else if (index + 1 === procurementStep) {

            line.classList.add("active");

        }

    });


    const statusTitle =
        document.querySelector(
            ".tracking-header h3"
        );


    const statusLarge =
        document.querySelector(
            ".status-large"
        );


    const messages = {

        1: "Token Generated",

        2: "Farmer Arrival",

        3: "Quality Assessment",

        4: "Procurement Accepted",

        5: "Payment Processed"

    };


    statusTitle.textContent =
        messages[procurementStep];


    const statusText =
        procurementStep === 5
            ? "Completed"
            : "In Progress";


    statusLarge.innerHTML =
        `<i class="fa-solid fa-circle-check"></i>
         ${statusText}`;


    if (procurementStep === 4) {

        showToast(
            "Your produce has been accepted for procurement.",
            "Procurement Accepted"
        );

    }


    if (procurementStep === 5) {

        showToast(
            "Your payment has been processed successfully.",
            "Payment Processed"
        );

    }


    if (procurementStep < 4) {

        showToast(
            "Procurement status updated.",
            "Status Updated"
        );

    }

}


/* =========================================
   VOICE ASSISTANT
========================================= */

const voiceButton =
    document.getElementById("voiceButton");


voiceButton.addEventListener(
    "click",
    openVoiceModal
);


function openVoiceModal() {

    document
        .getElementById("voiceModal")
        .classList.add("show");

}


function closeVoiceModal() {

    document
        .getElementById("voiceModal")
        .classList.remove("show");

}


function voiceResponse(type) {

    const status =
        document.getElementById(
            "voiceStatus"
        );


    let message = "";


    switch (type) {

        case "schedule":

            message =
                "Kanchipuram Procurement Centre is open today from 8 AM to 5 PM.";

            break;


        case "token":

            message =
                `Your current token is ${currentToken}. There are approximately 12 farmers ahead of you.`;

            break;


        case "centre":

            message =
                "The nearest available centre in this demo is Kanchipuram Procurement Centre.";

            break;


        case "payment":

            message =
                "Your current payment status is pending. It will be updated after procurement approval.";

            break;

    }


    status.textContent =
        message;


    speak(message);

}


/* =========================================
   TEXT TO SPEECH
========================================= */

function speak(text) {

    if (!("speechSynthesis" in window)) {

        showToast(
            "Voice playback is not supported by this browser.",
            "Voice Unavailable"
        );

        return;

    }


    window.speechSynthesis.cancel();


    const utterance =
        new SpeechSynthesisUtterance(text);


    utterance.rate = 0.9;

    utterance.pitch = 1;


    if (currentLanguage === "ta") {

        utterance.lang = "ta-IN";

    }

    else if (currentLanguage === "hi") {

        utterance.lang = "hi-IN";

    }

    else {

        utterance.lang = "en-IN";

    }


    window.speechSynthesis.speak(
        utterance
    );

}


/* =========================================
   LANGUAGE SYSTEM
========================================= */

const languageSelect =
    document.getElementById(
        "languageSelect"
    );


languageSelect.addEventListener(
    "change",
    function() {

        currentLanguage =
            this.value;


        changeLanguage(
            currentLanguage
        );

    }
);


function changeLanguage(language) {

    const elements =
        document.querySelectorAll(
            "[data-en]"
        );


    elements.forEach(element => {

        const translation =
            element.dataset[language];


        if (translation) {

            element.textContent =
                translation;

        }

    });


    showToast(
        language === "ta"
            ? "மொழி தமிழ் என மாற்றப்பட்டது."
            : language === "hi"
                ? "भाषा हिंदी में बदल दी गई है।"
                : "Language changed to English.",
        "Language Updated"
    );

}


/* =========================================
   CLOSE MODAL ON OUTSIDE CLICK
========================================= */

document
    .getElementById("voiceModal")
    .addEventListener("click", function(event) {

        if (event.target === this) {

            closeVoiceModal();

        }

    });


/* =========================================
   KEYBOARD ESCAPE
========================================= */

document.addEventListener(
    "keydown",
    function(event) {

        if (event.key === "Escape") {

            closeVoiceModal();

            hideToast();

            closeMobileSidebar();

        }

    }
);


/* =========================================
   AUTO DEMO QUEUE UPDATE
========================================= */

let queuePeople = 12;


setInterval(() => {

    if (queuePeople > 1) {

        queuePeople--;

    }


    const dashboardToken =
        document.getElementById(
            "dashboardToken"
        );


    /*
       Only update the queue display.
       This makes the demo feel live.
    */

    const queueTexts =
        document.querySelectorAll(
            ".stat-card small"
        );


    if (dashboardToken) {

        const statCard =
            dashboardToken.closest(
                ".stat-card"
            );


        if (statCard) {

            const small =
                statCard.querySelector(
                    "small"
                );


            if (small) {

                small.textContent =
                    `${queuePeople} people ahead`;

            }

        }

    }

}, 15000);


/* =========================================
   INITIALIZATION
========================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        setDefaultDate();

        console.log(
            "CivicBridge prototype initialized successfully."
        );

    }
);
