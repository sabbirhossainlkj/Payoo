//machine id -> input value
function getValueInput(id){
    const input = document.getElementById(id);
    const value = input.value;
    console.log(id,value)
    return value;
}

//machine -2
function getBalance (){
    const balanceElement = document.getElementById('Balance');
    const balance = balanceElement.innerText;
    console.log('current balance :', Number(balance))
    return Number(balance);
}
//machine -3
function setBalance(value){
 const balanceElement = document.getElementById('Balance');
 balanceElement.innerText = value;
}