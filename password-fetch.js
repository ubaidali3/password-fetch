let input=document.getElementById("input")
        let output=document.getElementById("output")
        input.addEventListener("input",()=>{
            let password=input.value;
            console.log(password)
            if(password.length<8){
                output.textContent="password is too short "
                output.style.color="red"
            }
            else{
                if(password.search(/[a-z]/)==-1){
                    output.textContent="password is missing a lowercase letter"
                    output.style.color="red"
                }
               else if(password.search(/[A-Z]/)==-1){
                    output.textContent="password is missing a uppercase letter"
                    output.style.color="red"
                }
                else if(password.search(/[0-9]/)==-1){
                    output.textContent="password is missing a 0 to 9 digit"
                    output.style.color="red"
                }
                else if(password.search(/[!/@/#/$/%/^/&/</>]/)==-1){
                    output.textContent="password is missing a special characater"
                    output.style.color="red"
                }
                else{
                    output.textContent="password is strong"
                    output.style.color="green"
                }

            }

        })