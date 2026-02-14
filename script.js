document.addEventListener('DOMContentLoaded',()=>{
    const expenseForm = document.getElementById("expense_form");
    const expenseNameInput = document.getElementById("expense_name");
    const expenseAmountInput = document.getElementById("expense_amount");
    const expenseList = document.getElementById("expense_list");
    const totalAmountDisplay = document.getElementById("total_amount");

    const expenses = [];

    let totalAmount = calculateTotal();


    // when form is submitted every single string comes up as string 
    expenseForm.addEventListener('submit',(e)=>{
        e.preventDefault();
        const name = expenseAmountInput.value.trim();
        console.log(typeof expenseAmountInput.value.trim())
    })


    function calculateTotal(){

    }
})