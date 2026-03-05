// // console.log('cashout number')

document.getElementById('btn-cashout').addEventListener('click', function(){
     //1- get the agent number & validate
     const cashoutNumber = getValueFormInput('cashout-number');
     if(cashoutNumber.length != 11){
        alert('invaild number')
        return;
     }
     //2- get the amount
     const cashoutAmount = getValueFormInput('cashout-amount')
    //  3- get the current balance
    const currentBalance = getBalance();
    //4- calculate new balance
    const newBalance = currentBalance - Number(cashoutAmount);
    console.log(newBalance)
    if(newBalance < 0){
        alert('invaild amout')
        return;
    }
    //5- get the pin and verify
    const cashoutpin = getValueFormInput('cashout-Pin');
    if(cashoutpin == '1234'){
        alert('success cashout')
        setBalance(newBalance)
        //1-history-container ke shore niya ashbo
    const history = document.getElementById('history-container');
    //2- new div create korbo
    const newHistory = document.createElement('div');
    //3- new div innerHTML add korbo
    newHistory.innerHTML = `<div class="transaction-card p-5 bg-base-100">
    cashout ${cashoutAmount} taka success to ${cashoutNumber} , at ${new Date()}
    </div>`
    //4- history container a newdiv append korbo
    history.append(newHistory)
    }
    else{
        alert('invaild cashout')
        return;
    }


})
// document.getElementById('btn-cashout').addEventListener('click', function(){
//         //1- get the agent number
//        const cashoutNumber = document.getElementById('cashout-number');
//        const number = cashoutNumber.value;
//        console.log(number)
//        if(number.length != 11){
//         alert('invaild number')
//         return;
//        }
//        //2- get the amount
//        const cashoutAmount = document.getElementById('cashout-amount');
//        const amount = cashoutAmount.value;
//        console.log('cashout amount :', amount)
//     //3- get the current balance
//     const totalBalance = document.getElementById('balance');
//     const balance = totalBalance.innerText;
//     // console.log('total balance :', balance)
//         //4- calculate new balance
// const newBalance = Number(balance) - Number(amount);
// if(newBalance < 0){
//     alert('invaild amount')
//     return;
// }
//     //5- get the pin and verify
//     const cashoutpin = document.getElementById('cashout-Pin')
//     const pin = cashoutpin.value;
//       if(pin == '1234'){
//             //5-1 true:: show an alert > set balance
//          alert('success cashout');
//          console.log('newBalance :',newBalance)
//          totalBalance.innerText = newBalance;
//       }
//       else{
//         alert('invaild cashout')
//         return;
//       }

// })
    
    

    
    
      
   
       

