var budget=document.getElementById("budgetamount");
var btn1=document.getElementById("budget");
var product=document.querySelector(".product");
var price=document.querySelector(".price");
var btn2=document.getElementById("amount");
var balance_amount=document.getElementById("balance");
var expenses=document.getElementById("Expenses");
var total_budget=0;
var count=0;

product.disabled = true;
price.disabled = true;
btn2.disabled = true;

btn1.addEventListener("click",()=>{
    var amount_one=Number(budget.value);

    // ❌ Reject empty, zero or negative
    if(!amount_one || amount_one <= 0) {
        alert("Invalid budget amount");
        budget.value="";
        return;
    }

    // ✅ Set budget
    var total_budget_elem=document.getElementById("total");
    expenses.innerText="0";
    total_budget_elem.innerText=amount_one;
    balance_amount.innerText=amount_one;
    budget.value="";

    // enable inputs
    product.disabled = false;
    price.disabled = false;
    btn2.disabled = false;
});

btn2.addEventListener("click",()=>{
    var price_amount=Number(price.value);
    var product_name=product.value.trim();

    // ❌ Reject invalid values
    if(!product_name) {
        alert("Enter product name");
        return;
    }
    if(!price_amount || price_amount <= 0) {
        alert("Invalid price amount");
        return;
    }

    var current_amount=Number(balance_amount.innerText);
    var tot=current_amount-price_amount;

    if (tot<0) {
        alert("Not enough balance");
        return;
    }

    var e=Number(expenses.innerText);
    expenses.innerText= e+price_amount;  
    balance_amount.innerText=tot;
    price.value="";
    
    if (tot <= 0) {
        product.disabled = true;
        price.disabled = true;
        btn2.disabled = true;
    }

    // table row
    var pro=document.getElementById("pro");
    var row=document.createElement("tr");
    row.className="container rounded-3 border";
    row.id="box";
    row.innerHTML=`
      <th scope="row">${count++}</th>
      <td>${product_name}</td>
      <td>${price_amount}</td>
      <td>
        <button class="edit btn btn-primary"><i class="fa-solid fa-file-pen fa-lg"></i></button>
        <button class="remove btn btn-danger"><i class="fa-solid fa-trash fa-lg"></i></button>
      </td>
    `;
    pro.appendChild(row);
    product.value="";

    // edit
    var editbtn= row.querySelector(".edit");
    var removebtn= row.querySelector(".remove");

    editbtn.addEventListener("click",()=>{
        product.value=product_name;
        price.value=price_amount;
        var current_amount=Number(balance_amount.innerText);
        var tot=current_amount+price_amount;
        balance_amount.innerText=tot;
        var e=Number(expenses.innerText);
        expenses.innerText= e-price_amount; 
        row.remove();

        if (tot>0) {
            product.disabled=false;
            price.disabled=false;
            btn2.disabled=false;
        }   
    });

    // remove
    removebtn.addEventListener("click",()=>{
        var current_amount=Number(balance_amount.innerText);
        var tot=current_amount+price_amount;
        balance_amount.innerText=tot;
        var e=Number(expenses.innerText);
        expenses.innerText= e-price_amount;
        row.remove();

        if (tot>0) {
            product.disabled=false;
            price.disabled=false;
            btn2.disabled=false;
        }      
    });
});
