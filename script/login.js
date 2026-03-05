//connection testing
// console.log('login form')


document.getElementById('btn-login')
.addEventListener('click', function(){
    // console.log('login button clicked')
    //1-get the mobile number input
    const inputNumber = document.getElementById('input-number');
    const contactNumber = inputNumber.value;
    console.log(contactNumber)
    //2-get the pin input
    const inputPin = document.getElementById('input-pin');
    const pin = inputPin.value;
    console.log(pin)
    //3-match pin & mobile number
    if(contactNumber == '01889411788' && pin == '1234'){
     //3-1 true:::>> alert> homepage
        alert('login success')
        // window.location.replace('/home.html')
        window.location.assign('/home.html')
    }
    else{
    //3-1 false:::>> alert> return
    alert('login failed')
    return;
    }
})

//step-1
document.getElementById('btn-login').addEventListener('click', function(){
    // console.log('login suer form')
//step-2    
const inputNumber = document.getElementById('input-number');
// console.log(inputNumber)
const contactNumber = inputNumber.value;
console.log(contactNumber)
//step-3
const inputPin = document.getElementById('input-Pin');
const pin = inputPin.value;
console.log(pin)
//step-4
if(contactNumber == '01850855463' && pin == '1234'){
         //3-1 true:::>> alert> homepage
    alert('login success')
    // window.location.replace('/home.html')
    window.location.assign('/home.html')
}
else{
        //3-1 false:::>> alert> return
    alert('login failed')
    return;
}
})