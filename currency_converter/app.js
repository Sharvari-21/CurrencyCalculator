const BASE_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/eur.json"

const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button")

for(let select of dropdowns){
    for(code in countryList){
        let newoption = document.createElement("option");
        newoption.innerText = currcode;
        newoption.value = currcode;
        if(select.name === "from" && currCode === "USD"){
            newoption.selected = "selected";
        } else if(select.name === "to" && currCode === "INR"){
            newoption.selected = "selected";
        }
        select.append(newoption);
    }
    select.addEventListener("click",(evt)=>{
        updateflag(evt,target);
    });
}

const updateflag = (element) => {
    let currcode = element.value;
    console.log(currcode);
    let countrycode = countryList[currcode];
    let newsrc = `https://flagsapi.com/${countrycode}/flat/64.png`;
    element.parentElement.querySelector("img");
    img.src = newsrc;
};

btn.addEventListener("click",(evt)=>{
    evt.preventDefault();
    let amount = document.querySelector(".amount input");
    let amtval = amount.value;
    console.log(amtval);
    if(amtval === "" || amtval < 1){
        amtval = 1;
        amount.value = "1";
    }

    const URL = `BASE_URL/`
})