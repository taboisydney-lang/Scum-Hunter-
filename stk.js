// STK Push - SAFE VERSION: App never asks for PIN. PIN is entered on Safaricom pop-up only.
const DARAJA_CONFIG={CONSUMER_KEY:"YOUR_CONSUMER_KEY",CONSUMER_SECRET:"YOUR_CONSUMER_SECRET",SHORTCODE:"174379",PASSKEY:"YOUR_PASSKEY",CALLBACK_URL:"https://yourdomain.com/callback",ENV:"sandbox"};
let pendingPayment=null;
async function sendSTKPush(phone,amount,description){
  console.log("STK Push:",{phone,amount,description});
  // In production, call your backend / Daraja API here. Backend sends real STK push.
  // Frontend must NEVER collect PIN.
  return new Promise(res=>setTimeout(()=>res({success:true,CheckoutRequestID:"ws_CO_"+Date.now()}),800));
}
function validatePhone(p){return /^07\d{8}$/.test(p);}
function cancelSTK(){alert('Payment cancelled, try again.');}
