//home login
function log(){
window.location='./login.html'
}
//home Register
function reg(){
    window.location='./register.html'
}
// register page
function register(){
 registration={
    user:uname.value,
    acno:acnumber.value,
    psd:pswd.value
 }
if(registration.acno in localStorage){
alert("User already exists")
}
else{
    localStorage.setItem(registration.acno,JSON.stringify(registration))
    alert("Registered Successfully")
    uname.value=""
    acnumber.value=""
    pswd.value=""
    window.location='./login.html'
}
}
// login page
function login(){
    loginuser={
    accno:acnumber.value,
    pasd:pswd.value
    }
    if(loginuser.accno in localStorage){
        let data = JSON.parse(localStorage.getItem(loginuser.accno))
        if(data.psd==loginuser.pasd){
            alert("Logined Successfully")
            window.location='./service.html'

        }
        else{
            alert("Incorrect Password")
        }
    }
    else{
        alert("Account Number is not registered")
        }
}
// Deposit
function deposit(){
    depositamount={
        dam:Number(depamnt.value),
        dacno:depacno.value
    }
    if(!depositamount.dam || depositamount.dam<=0){
        alert("Amount does not be empty")
        return
    }
    if(depositamount.dacno in localStorage){
        let accuser = JSON.parse(localStorage.getItem(depositamount.dacno))
        if(!accuser.balance){
            accuser.balance=0;
        }
        else{
            accuser.balance = Number(accuser.balance)
        }
        accuser.balance+=depositamount.dam;
        localStorage.setItem(depositamount.dacno,JSON.stringify(accuser))
        alert("Your amount is successfully added")
        depamnt.value=""
        depacno.value=""
        newdata.innerHTML =`Your current balance: ${accuser.balance}`;
    }
    else{
        alert("Incorrect account number")
    }
}
function withdraw(){
    withdrawamount={
        wam:Number(withamnt.value),
        wacno:withacno.value
    }
    if(!withdrawamount.wam || withdrawamount.wam<=0){
        alert("Amount does not be empty")
        return
    }
    if(withdrawamount.wacno in localStorage){
        let accuser2 = JSON.parse(localStorage.getItem(withdrawamount.wacno))
        accuser2.balance = Number(accuser2.balance) || 0;
    if(withdrawamount.wam>accuser2.balance){
        alert("Insufficient balance")
    }
    alert(`account balance before withdrawal:${accuser2.balance}`)
    alert(`withdrawal amount:${withdrawamount.wam}`)
        accuser2.balance-=withdrawamount.wam;
        localStorage.setItem(withdrawamount.wacno,JSON.stringify(accuser2))
        alert("Your amount is successfully withdrawn")
        alert(`Bank balance after withdrawal:${accuser2.balance}`)
        depamnt.value=""
        depacno.value=""
        datanew.innerHTML =`Your current balance: ${accuser2.balance}`;
    }
    else{
        alert("Incorrect account number")
    }

}
function logout(){
    window.location='./index.html'
}