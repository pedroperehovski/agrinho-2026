// Rolagem suave para "Sobre"
document.getElementById("btnSaibaMais").addEventListener("click", function(){
    document.getElementById("sobre").scrollIntoView({behavior:"smooth"});
});

// Quiz interativo
document.getElementById("btnVerificar").addEventListener("click", function(){
    const resposta = document.querySelector('input[name="resposta"]:checked');
    const resultado = document.getElementById("resultado");

    if(!resposta){
        resultado.innerHTML = "⚠️ Selecione uma alternativa.";
        resultado.style.color = "orange";
        return;
    }

    if(resposta.value === "certo"){
        resultado.innerHTML = "✅ Correto! A irrigação eficiente reduz o desperdício de água.";
        resultado.style.color = "green";
    } else{
        resultado.innerHTML = "❌ Resposta incorreta. Tente novamente.";
        resultado.style.color = "red";
    }
});