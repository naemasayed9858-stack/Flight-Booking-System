let summary_details=document.querySelector(".summary-details")
let pricing_details=document.querySelector(".pricing-details")
let payment_fields=document.querySelector(".payment-fields")
let inputs=document.querySelectorAll("input[type='radio']")
let selectedPaymentMethod = null;
console.log(inputs);
inputs.forEach((input)=>{
    input.addEventListener("change",function(){
         inputs.forEach((input)=>{
        input.parentElement.style.backgroundColor="transparent"
        input.parentElement.style.border="none "
        })
        // console.log(this.id);
        input.parentElement.style.backgroundColor="white"
        input.parentElement.style.border="2px solid  var(--Frame6) "
        input.parentElement.style.borderRadius="8px "
        //  input.nextElementSibling.style.color="white"
        selectedPaymentMethod= input.id
        if(input.id==="card"){
            displayCard()
        }
        else if(input.id==="bank"){
            displayBank()
        }
        else {
            displayWallet()
        }
    })
})
function displayCard(){
    payment_fields.innerHTML=`
     <form action="">
        <div class="card-details">
        <div class="card-number">
            <label for="card_number">Card Number *</label> <br>
            <input type="text" placeholder="1234 5678 9012 3456" id="card_number">
        </div>

        <div class="card-bottom">
            <div class="expiry">
                <label for="expiry">Expiry Date *</label> <br>
                <input type="text" placeholder="MM/YY" id="expiry">
            </div>
            <div class="cvv">
                <label for="cvv">CVV *</label> <br>
                <input type="text" placeholder="123" id="cvv">
            </div>
        </div>

        <div class="cardholder-name">
            <label for="cardholder">Cardholder Name *</label> <br>
            <input type="text" placeholder="John Doe" id="cardholder">
        </div>
    </div>
</form>
    `
    bindPaymentValidation();
    
}
function displayBank(){
    payment_fields.innerHTML=`
     <form action="">
<div class="card-details">

    <div class="card-number">
        <label for="bank_name">Bank Name *</label> <br>
        <input type="text" placeholder="Enter Bank Name" id="bank_name">
    </div>

    <div class="card-bottom">

        <div class="expiry">
            <label for="account_number">Account Number *</label> <br>
            <input type="text" placeholder="Enter Account Number" id="account_number">
        </div>

        <div class="cvv">
            <label for="branch_code">Branch Code *</label> <br>
            <input type="text" placeholder="Enter Branch Code" id="branch_code">
        </div>

    </div>

    <div class="cardholder-name">
        <label for="account_holder">Account Holder Name *</label> <br>
        <input type="text" placeholder="John Doe" id="account_holder">
    </div>

</div>
    </form>
    `
    bindPaymentValidation();

}
function displayWallet(){
    payment_fields.innerHTML=`
    <form action="">
<div class="card-details">

    <div class="card-number">
        <label for="wallet_provider">Wallet Provider *</label> <br>
        <input type="text" placeholder="Vodafone Cash" id="wallet_provider">
    </div>

    <div class="card-bottom">

        <div class="expiry">
            <label for="wallet_phone">Wallet Phone Number *</label> <br>
            <input type="text" placeholder="01XXXXXXXXX" id="wallet_phone">
        </div>

        <div class="cvv">
            <label for="wallet_pin">Wallet PIN *</label> <br>
            <input type="password" placeholder="****" id="wallet_pin">
        </div>

    </div>

    <div class="cardholder-name">
        <label for="wallet_owner">Wallet Owner Name *</label> <br>
        <input type="text" placeholder="John Doe" id="wallet_owner">
    </div>

</div>
    </form>
    `
    bindPaymentValidation();

}
// get id from url
let params=new URLSearchParams(window.location.search);
let id=Number(params.get("id"))
console.log(id);
async function getData(id){
    let response=await fetch(`http://localhost:3000/flights/${id}`);
    let flight=await response.json();
    // console.log(flight.airlineId);
    let response2=await fetch(`http://localhost:3000/airlines/${flight.airlineId}`)
    let airline=await response2.json()
    // console.log(airline);
    displayData(flight,airline)
}

getData(id)

function displayData(flight,airline){
    // console.log(flight);
    summary_details.innerHTML=`
    <div class="summary-item">
    <p class="label">Flight</p>
    <p class="value">${airline.name}</p>
</div>
<div class="summary-item">
    <p class="label">Route</p>
    <p class="value">${flight.from.code} → ${flight.to.code}</p>
</div>
<div class="summary-item">
    <p class="label">Departure</p>
    <p class="value">${flight.departureTime}</p>
</div>
<div class="summary-item">
    <p class="label">Duration</p>
    <p class="value">${flight.duration}</p>
</div>
    `
    pricing_details.innerHTML=`
    <div class="price-row">
    <span>Base Fare</span>
    <span>${flight.fare.baseFare}</span>
</div>
<div class="price-row">
    <span>Taxes & Fees</span>
    <span>${flight.fare.taxes}</span>
</div>
<div class="price-row total">
    <span>Total</span>
    <span>${flight.fare.total}</span>
</div> 
    
    `

}



// validate
function valedation(element, value) {
    switch (element) {
        case "first_name":
        case "last_name":
        case "cardholder":
        case "account_holder":
        case "wallet_owner":
            return /^[a-zA-Z]{3,}(?: [a-zA-Z]{3,})*$/.test(value.trim());
        case "email":
            return /^[a-zA-Z0-9]+@[a-zA-Z]+\.[a-zA-Z]{3,}$/.test(value);
        case "phone":
        case "wallet_phone":
            return /^01[1205]\d{8}$/.test(value);
        case "nationality":
            return /^[a-zA-Z]+(?: [a-zA-Z]+)*$/.test(value);
        case "card_number":
            return /^\d{4}(\s?\d{4}){3}$/.test(value);
        case "expiry":
            return /^(0[1-9]|1[0-2])\/\d{2}$/.test(value);
        case "cvv":
            return /^\d{3,4}$/.test(value);
        case "bank_name":
        case "wallet_provider":
            return value.trim().length >= 3;
        case "account_number":
            return /^\d{8,20}$/.test(value);
        case "branch_code":
            return /^\d{3,10}$/.test(value);
        case "wallet_pin":
            return /^\d{4,6}$/.test(value);
        default:
            return false;
    }
}
// show error
function showError(element, isValid, message) {
    if (!isValid) {
        let oldSpan = element.parentElement.querySelector("span");
        if (oldSpan) {
            oldSpan.innerHTML = message;
        } else {
            let span = document.createElement("span");
            span.innerHTML = message;
            element.style.border = "1px solid red";
            span.style.display = "block";
            span.style.color = "red";
            span.style.textAlign = "center";
            element.parentElement.appendChild(span);
        }

    } else {
        element.style.border = "";
        let span = element.parentElement.querySelector("span");
        if (span) {
            span.remove();
        }
    }
}

function bindLiveValidation(input, validationKey, message) {
    if (!input) return;

    input.addEventListener("input", function () {
        showError(input, valedation(validationKey, input.value), message);
    });

    input.addEventListener("blur", function () {
        showError(input, valedation(validationKey, input.value), message);
    });
}

function bindPaymentValidation() {
    if (selectedPaymentMethod === "card") {
        bindLiveValidation(document.getElementById("card_number"), "card_number", "Enter valid card number");
        bindLiveValidation(document.getElementById("expiry"), "expiry", "Enter valid expiry date");
        bindLiveValidation(document.getElementById("cvv"), "cvv", "Enter valid CVV");
        bindLiveValidation(document.getElementById("cardholder"), "cardholder", "Enter valid cardholder name");
    }

    if (selectedPaymentMethod === "bank") {
        bindLiveValidation(document.getElementById("bank_name"), "bank_name", "Enter valid bank name");
        bindLiveValidation(document.getElementById("account_number"), "account_number", "Enter valid account number");
        bindLiveValidation(document.getElementById("branch_code"), "branch_code", "Enter valid branch code");
        bindLiveValidation(document.getElementById("account_holder"), "account_holder", "Enter valid account holder name");
    }

    if (selectedPaymentMethod === "wallet") {
        bindLiveValidation(document.getElementById("wallet_provider"), "wallet_provider", "Enter valid wallet provider");
        bindLiveValidation(document.getElementById("wallet_phone"), "wallet_phone", "Enter valid wallet phone number");
        bindLiveValidation(document.getElementById("wallet_pin"), "wallet_pin", "Enter valid wallet PIN");
        bindLiveValidation(document.getElementById("wallet_owner"), "wallet_owner", "Enter valid wallet owner name");
    }
}

// form and inputs
let form = document.querySelector(".form");
let first_name = document.getElementById("first_name");
let email = document.getElementById("email");
let last_name = document.getElementById("last_name");
let phone = document.getElementById("phone");
let nationality = document.getElementById("nationality");

bindLiveValidation(first_name, "first_name", "Enter valid first name");
bindLiveValidation(email, "email", "Enter valid email");
bindLiveValidation(last_name, "last_name", "Enter valid last name");
bindLiveValidation(phone, "phone", "Enter valid phone number");
bindLiveValidation(nationality, "nationality", "Enter valid nationality");

form.addEventListener("change", function () {

    let validFirst = valedation("first_name", first_name.value);
    let validEmail = valedation("email", email.value);
    let validLast = valedation("last_name", last_name.value);
    let validPhone = valedation("phone", phone.value);
    let validNationality = valedation(  "nationality",  nationality.value );

    showError(first_name,  validFirst,  "Enter valid first name"  );

    showError(email, validEmail, "Enter valid email"   );

    showError(last_name,validLast,"Enter valid last name" );

    showError( phone, validPhone,"Enter valid phone number");

    showError(
        nationality,
        validNationality,
        "Enter valid nationality"
    );
});
  let confirm_btn=document.querySelector(".confirm-btn")
         let userId=1; // local storege user
          confirm_btn.addEventListener("click",function(e){
            e.preventDefault()

    // validation مرة تانية عند الضغط
    let validFirst = valedation("first_name", first_name.value);
    let validEmail = valedation("email", email.value);
    let validLast = valedation("last_name", last_name.value);
    let validPhone = valedation("phone", phone.value);
    let validNationality = valedation(
        "nationality",
        nationality.value
    );

    showError(first_name, validFirst, "Enter valid first name");
    showError(email, validEmail, "Enter valid email");
    showError(last_name, validLast, "Enter valid last name");
    showError(phone, validPhone, "Enter valid phone number");
    showError(nationality, validNationality,"Enter valid nationality" );


  if (
            !validFirst ||
            !validLast ||
            !validEmail ||
            !validPhone ||
            !validNationality
        ) {
            return;
        }
        if(selectedPaymentMethod===null){
        alert("Please Please select a payment method")
        return
    }

    let paymentFieldsValid = true;
    let paymentErrors = [];

    if (selectedPaymentMethod === "card") {
        const cardNumber = document.getElementById("card_number");
        const expiry = document.getElementById("expiry");
        const cvv = document.getElementById("cvv");
        const cardholder = document.getElementById("cardholder");

        let validCardNumber = valedation("card_number", cardNumber.value);
        let validExpiry = valedation("expiry", expiry.value);
        let validCvv = valedation("cvv", cvv.value);
        let validCardholder = valedation("cardholder", cardholder.value);

        showError(cardNumber, validCardNumber, "Enter valid card number");
        showError(expiry, validExpiry, "Enter valid expiry date");
        showError(cvv, validCvv, "Enter valid CVV");
        showError(cardholder, validCardholder, "Enter valid cardholder name");

        paymentFieldsValid = validCardNumber && validExpiry && validCvv && validCardholder;
    }

    if (selectedPaymentMethod === "bank") {
        const bankName = document.getElementById("bank_name");
        const accountNumber = document.getElementById("account_number");
        const branchCode = document.getElementById("branch_code");
        const accountHolder = document.getElementById("account_holder");

        let validBankName = valedation("bank_name", bankName.value);
        let validAccountNumber = valedation("account_number", accountNumber.value);
        let validBranchCode = valedation("branch_code", branchCode.value);
        let validAccountHolder = valedation("account_holder", accountHolder.value);

        showError(bankName, validBankName, "Enter valid bank name");
        showError(accountNumber, validAccountNumber, "Enter valid account number");
        showError(branchCode, validBranchCode, "Enter valid branch code");
        showError(accountHolder, validAccountHolder, "Enter valid account holder name");

        paymentFieldsValid = validBankName && validAccountNumber && validBranchCode && validAccountHolder;
    }

    if (selectedPaymentMethod === "wallet") {
        const walletProvider = document.getElementById("wallet_provider");
        const walletPhone = document.getElementById("wallet_phone");
        const walletPin = document.getElementById("wallet_pin");
        const walletOwner = document.getElementById("wallet_owner");

        let validWalletProvider = valedation("wallet_provider", walletProvider.value);
        let validWalletPhone = valedation("wallet_phone", walletPhone.value);
        let validWalletPin = valedation("wallet_pin", walletPin.value);
        let validWalletOwner = valedation("wallet_owner", walletOwner.value);

        showError(walletProvider, validWalletProvider, "Enter valid wallet provider");
        showError(walletPhone, validWalletPhone, "Enter valid wallet phone number");
        showError(walletPin, validWalletPin, "Enter valid wallet PIN");
        showError(walletOwner, validWalletOwner, "Enter valid wallet owner name");

        paymentFieldsValid = validWalletProvider && validWalletPhone && validWalletPin && validWalletOwner;
    }

    if (!paymentFieldsValid) {
        return;
    }
        // create booking
    let userBooking={
        userId:userId,
        flightId:id,
        seat: "12A",
        passenger: {
        firstName:first_name.value,
        lastName: last_name.value,
        email: email.value,
        phone: phone.value,
        nationality: nationality.value
    },
    paymentMethod:selectedPaymentMethod ,
    bookingDate: new Date().toLocaleDateString("en-GB"),
    status: "confirmed"

    }

async function checkBooking(userBooking) {

    let response = await fetch("http://localhost:3000/bookings");
    let bookings = await response.json();

    let alreadyBooked = bookings.some((booking) =>
        booking.userId === userBooking.userId &&
        booking.flightId === userBooking.flightId &&
        booking.passenger.firstName === userBooking.passenger.firstName &&
        booking.passenger.lastName === userBooking.passenger.lastName &&
        booking.passenger.email === userBooking.passenger.email &&
        booking.passenger.phone === userBooking.passenger.phone &&
        booking.passenger.nationality === userBooking.passenger.nationality
    );

    if (alreadyBooked) {
        alert("You already booked this flight with the same passenger data.");
        return;
    }

    postBooking(userBooking);
}
checkBooking(userBooking);




    // postBooking(userBooking)
    })

// createBooking();
async function postBooking(booking) {
    let response=await fetch("http://localhost:3000/bookings",{
        method:"POST",
        headers: {
            "Content-Type": "application/json"
        },
         body: JSON.stringify(booking)



    })
    let data = await response.json();
    console.log(data);
     localStorage.setItem("userbooking",JSON.stringify(booking))
       location.href = `../html/success.html?id=${id}`;
    
}