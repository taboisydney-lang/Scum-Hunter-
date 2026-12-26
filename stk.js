const DARAJA_CONFIG = {
    CONSUMER_KEY: "YOUR_CONSUMER_KEY",
    CONSUMER_SECRET: "YOUR_CONSUMER_SECRET",
    SHORTCODE: "174379",
    PASSKEY: "YOUR_PASSKEY",
    CALLBACK_URL: "https://yourdomain.com/callback",
    ENV: "sandbox"
};

let pendingPayment = null;

async function sendSTKPush(phone, amount, description) {
    console.log("STK Push:", { phone, amount, description });
    return new Promise(res => setTimeout(() => res({
        success: true,
        CheckoutRequestID: "ws_CO_" + Date.now()
    }), 800));
}

function validatePhone(p) {
    return /^07\d{8}$/.test(p);
}

function cancelSTK() {
    let m = document.getElementById('stkPinModal');
    if (m) m.classList.add('hidden');
    alert('Malipo yameghairiwa, jaribu tena.');
}

function confirmSTKPin(type) {
    let pin = document.getElementById('stkPin')?.value;

    if (!pin || pin.length < 4) {
        alert('Weka PIN sahihi');
        return;
    }

    let m = document.getElementById('stkPinModal');
    if (m) m.classList.add('hidden');

    if (type === 'check') {
        completeCheckPayment();
    } else if (type === 'course') {
        completeCoursePayment();
    } else if (type === 'bundle') {
        completeBundlePayment();
    } else if (type === 'generic') {
        completeGenericPayment();
    }

    alert('✅ Malipo yamefanikiwa! Asante.');
}
