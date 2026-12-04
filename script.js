function calculateDiscount()
{
    let price=document.getElementById("price").value;
    let discount=document.getElementById("discount").value;
    if(price==="" || discount==="")
    {
        document.getElementById("error").innerHTML="Please fill all the fields!";
        return;
    }
    price=Number(price);
    discount=Number(discount);
    if(price<=0 || discount<0 || discount>100)
    {
        document.getElementById("error").innerHTML="Enter a valid price and discount(0-100)!";
        return;
    }
    let saved=(price*discount)/100;
    let final=price-saved;
    document.getElementById("finalPrice").innerHTML="₹ "+final.toFixed(2);
    document.getElementById("savedAmount").innerHTML="You Saved: ₹ "+saved.toFixed(2);
    document.getElementById("error").innerHTML="";
}