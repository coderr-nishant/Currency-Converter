const baseUrl="https://api.frankfurter.dev/v2/rate";

const dropdown=document.querySelectorAll(".dropdown select");
const btn=document.querySelector("form button");
const fromCurr=document.querySelector(".from select");
const toCurr=document.querySelector(".to select");
const msg=document.querySelector(".msg");
for(let select of dropdown){
    for(let currCurrency in countryList){
        let newOption=document.createElement("option");
        newOption.innerText=currCurrency;
        newOption.value=currCurrency;
        if(select.name==="from"&&currCurrency==="USD"){
            newOption.selected="selected";
        }else if(select.name==="to"&&currCurrency==="INR"){
            newOption.selected="selected";
        }
        select.append(newOption);

    }
    select.addEventListener("change",(evt)=>{
            updateFlag(evt.target);
        });
}

const updateFlag=(events)=>{
    let currCode=events.value;
    let countryCode=countryList[currCode];
    let newlink=`https://flagsapi.com/${countryCode}/flat/64.png`;
    let img=events.parentElement.querySelector("img");  // it will select the select-container as a parent element
    img.src=newlink;
}


btn.addEventListener("click",async (evt)=>{
    evt.preventDefault();  //This method helps to prevent any action to occur when we submit the form like earlier on clicking the button the link of the page changes but now this will not happen.
    let amount=document.querySelector(".amount input");
    let amt=amount.value;
    console.log(amt);
    if(amt===""||amt<1){
        amount.value="1";
        amt=1;
    }
    // console.log(fromCurr.value,toCurr.value);
    const URL=`${baseUrl}/${fromCurr.value.toUpperCase()}/${toCurr.value.toUpperCase()}`;
    let response=await fetch(URL);
    if (!response.ok) {
    throw new Error("Unable to fetch exchange rate");
    }
    let data=await response.json();
    console.log(data);
    let rate=data.rate;
    console.log(rate);
    let finalAmount=rate*amt;
    console.log(finalAmount);
    msg.innerText=`${amt} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
})