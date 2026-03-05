//machine id -> input value
function getValueFormInput(id){
    const input = document.getElementById(id);
    const value = input.value;
    console.log(id, value);
    return value;
}
//machine id -> balance 
function getBalance(){
    const balanceElement = document.getElementById('balance');
    const balance = balanceElement.innerText;
    console.log(Number(balance))
    return Number(balance);
}

//machine value -> set balance
function setBalance(value){
    const balanceElement = document.getElementById('balance');
    balanceElement.innerText= value;
}

// machine value -> set balance
function showOnly(id){
    const addMoney = document.getElementById('add-money');
    const cashOut = document.getElementById('cashout');
    const history = document.getElementById('history')
    // console.log(`add money- ${addMoney} cashout- ${cashOut}`)

    // sovai k hidden kore deo
    addMoney.classList.add('hidden')
    cashOut.classList.add('hidden')
    history.classList.add('hidden')
    //id wala element ta ke tumi show koro
    const selected = document.getElementById(id);
    selected.classList.remove('hidden')
}


