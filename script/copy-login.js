// console.log('i love you soma');
document.getElementById('btn-login').addEventListener('click', function(){
    //1
    const inputNumber = document.getElementById('input-number');
    const number = inputNumber.value;
    console.log(number)
    //2
    const inputPin = document.getElementById('input-Pin');
    const pin = inputPin.value;
    console.log(pin)
    //3
    if(number == '01889411788' && pin == '1234'){
        alert('login success')
        // window.location.replace('/index.html')
        window.location.assign('/index.html')
    }
    else{
        alert('login fail')
        return;
    }
})