document.getElementById('add-money-btn').addEventListener('click', function(){
    // console.log('add money success')
    //1- get Select A Bank
    const selectBank =getValueFormInput('select-bank');
    if(selectBank == 'Select bank'){
        alert('please select a bank')
        return;
    }
    //2- get bank account number
    const accountNumber =getValueFormInput('add-account-number');
    if(accountNumber.length != 11){
        alert('invalid account number')
       return;
    }
    //3- get add money
    const addMoney = getValueFormInput('add-money-amount');
    const currentBalance = getBalance();
    const newBalance = currentBalance  + Number(addMoney);
    // console.log('newBalance :', newBalance)

    //4- get add pin
    const addPin = getValueFormInput('add-pin');
    if(addPin == '1234'){
    alert(`add money success
         ${addMoney}
        at ${new Date()}`)
        setBalance(newBalance)
        //1-history-container ke shore niya ashbo
    const history = document.getElementById('history-container');
    //2- new div create korbo
    const newHistory = document.createElement('div');
    //3- new div innerHTML add korbo
    newHistory.innerHTML = `<div class="transaction-card p-5 bg-base-100">
    add money success form ${addMoney} , accountNumber ${accountNumber} at ${new Date()}
    </div>`
    //4- history container a newdiv append korbo
    history.append(newHistory)
    }
    else{
        alert('invalid pin number')
        return;
    }
});

