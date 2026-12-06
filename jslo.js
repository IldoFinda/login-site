function Loga () {
     var numero= document.getElementById("numero").value;
      var email = document.getElementById("email").value;

      if (numero == "923320657" ) {
        alert("BEM VINDO SENHOR");
        window.location.href="for.html";
      }
     if (email == "ildoFinda@gmail.com") {
      alert("BEM VINDO SENHOR");
      window.location.href="for.html";
     }
       
      else{
        alert("NÃO ENTRA SENHOR");
              }

               localStorage.setItem("numero", numero);
               localStorage.setItem("email", email);
           }           
function btnvoltar() {
        window.location.href="Part.html"
  
}           