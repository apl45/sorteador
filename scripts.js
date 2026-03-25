function generateNumber(){
    
    const min = Math.ceil(document.querySelector(".input-min").value)
    const max = Math.floor(document.querySelector(".input-max").value)
    const mostrar = document.querySelector(".mostrar")

    if(max > min){
        const result = Math.floor(Math.random() * (max - min + 1)) + min    
        mostrar.innerHTML = `O número sorteado é : ${result}` 
    }else{
        alert("Por favor digite os valores corretamente!  o valor inicial tem que ser menor que o final! ")
    }
       
    
}

