let display = document.querySelector('input[name="display"]');
let buttons=document.querySelectorAll('input[type="button"]');
buttons.forEach(function(button)
{
    button.addEventListener("click",function(){
        let val=button.value;
        
        if(val=== "AC"){
            display.value="";
        }
        else if(val === "DE"){
            display.value=display.value.slice(0,-1);
        }
        else if(val === "="){
            try{
                display.value=eval(display.value);
            }catch(error){
                display.value="Error";
            }
        }
        else{
            display.value += val;
        }
    });
});