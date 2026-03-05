document.getElementById('bnt-add-money').addEventListener('click', function(){
    //1
    const selectBank = getValueInput('select-bank')
    if(selectBank == 'Select back'){
        alert('select bank')
    }
    //2
    const AccountNumber = getValueInput('Account-number');
    if(AccountNumber.length != 11){
        alert('invalid account number')
    }
    //3
    const addAmount = getValueInput('add-amount');
    const currentBalance = getBalance();
    const newBalance =currentBalance  + Number(addAmount)
    //4
    const bankPin = getValueInput('bank-pin');
    if(bankPin == '1234'){
        alert(`add money success form ${selectBank} at ${new Date()}`)
        setBalance(newBalance);
    }
    else{
        alert('invalid pin')
        return;
    }
})