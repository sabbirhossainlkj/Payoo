document.getElementById('Cashout-btn').addEventListener('click', function(){
    //1
    const cashoutNumber = getValueInput('Cashout-number')
    if(cashoutNumber.length != 11){
        alert('invalid number')
    }
    //2
    const CashoutAmount =getValueInput('Cashout-amount');
    console.log(CashoutAmount)
    //3
    
    const balanceElement = getBalance()
    console.log(balanceElement)
    //4
    const newBalance = balanceElement - Number(CashoutAmount)
    console.log(newBalance)
    if(newBalance < 0){
        alert('invalid balance')
        return
    }
    //5
    const cashoutpin = getValueInput('Cashout-pin');
    if(cashoutpin == '1234'){
        alert('cashout success')
        setBalance(newBalance);
    }
    else{
        alert('invalid pin')
        return;
    }
})
// document.getElementById('Cashout-btn').addEventListener('click', function(){
//     //step-1
//     const CashoutNumber = document.getElementById('Cashout-number');
//     const number = CashoutNumber.value;
//     if(number.length !=11){
//         alert('invalid number')
//         return;
//     }
//     // console.log(number)
//  //step-2
//  const CashoutAmount = document.getElementById('Cashout-amount');
//  const amount = CashoutAmount.value;
// //  console.log(amount)
//  //step-3
//  const balanceElement = document.getElementById('Balance');
//  const balance = balanceElement.innerText;
// //  console.log(balance)

//  const newbalance = Number(balance) - Number(amount);
//  if(newbalance < 0){
//     alert('invalid amount')
//     return;
//  }
//  console.log('newbalance :', newbalance)
// //step-4
// const CashoutPin = document.getElementById('Cashout-pin');
// const pin = CashoutPin.value;
// if(pin == '1234'){
//     alert('cashout success')
//     balanceElement.innerText = newbalance;
// }
// else{
//     alert('invalid pin')
//     return;
// }
// }) 