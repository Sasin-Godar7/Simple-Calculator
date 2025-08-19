// let string = "";
// let buttons = document.querySelectorAll('.button');
// Array.from(buttons).forEach((button)=>{
//     button.addEventListener('click', (e)=>{

//     console.log(e.target)
//     string = string + e.target.innerHtml;
//     document.querySelector('input').value=string;
//     })
// })


let string = "";
let buttons = document.querySelectorAll('.button');

Array.from(buttons).forEach((button) => {
    button.addEventListener('click', (e) => {
        let value = e.target.innerHTML; // ✅ Corrected

        
       
        if(value === '='){
            string = eval(string);  // calculate the result
            document.querySelector('input').value = string;
        }
        // else if(value === '*'){
        //     string += '*'; // replace X with *
        //     document.querySelector('input').value = string;
        // }
        else if(value=='C')
        {
            string=""
             document.querySelector('input').value = string;
        }
        else{
            string += value;
            document.querySelector('input').value = string;
        }
    });
});
