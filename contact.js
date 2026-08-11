import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.2/firebase-app.js";

import {
    getFirestore,
    doc,
    setDoc
} from "https://www.gstatic.com/firebasejs/10.7.2/firebase-firestore.js";

import {
    initializeAppCheck,
    ReCaptchaEnterpriseProvider
} from "https://www.gstatic.com/firebasejs/10.7.2/firebase-app-check.js";


// Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyBhZPapLO9Tct8ELiOHhf_EgrOg51e81Ko",
    authDomain: "imprints-office.firebaseapp.com",
    projectId: "imprints-office",
    storageBucket: "imprints-office.firebasestorage.app",
    messagingSenderId: "36589313816",
    appId: "1:36589313816:web:5a4ca6038623a92ea8c86d",
    measurementId: "G-8Q262MW602"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);


// Initialize Firebase App Check
const appCheck = initializeAppCheck(app, {
    provider: new ReCaptchaEnterpriseProvider(
        "6LeXmnstAAAAAKsH528vmq1ewUyYFNKveHaMTLyv"
    ),
    isTokenAutoRefreshEnabled: true
});


// Initialize Firestore
const db = getFirestore(app);


// Get the form
const form = document.getElementById("register-form");


form.addEventListener("submit", async (event) => {

    event.preventDefault();


    // Get values from form
    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();


    // Check empty values
    if (!name || !phone) {
        alert("Please enter your name and phone number.");
        return;
    }


    // Check 10-digit Indian phone number
    if (!/^[0-9]{10}$/.test(phone)) {
        alert("Please enter a valid 10-digit phone number.");
        return;
    }


    try {

        // Use phone number as document ID
        const contactRef = doc(db, "contacts", phone);


        // Save customer details
        await setDoc(contactRef, {
            name: name,
            phone: phone
        });


        alert("Details saved successfully!");


        // Clear form
        form.reset();


        // Redirect
        window.location.href = "index.html";


    } catch (error) {

        console.error("Error:", error);

        alert("Failed to save details: " + error.message);

    }

});