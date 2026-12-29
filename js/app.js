import{Infos,Enregistrer,AjouterUtilisateur,VerifierEmail,Connexion}from"./function.js"
let formInscription=document.getElementById("formInscription")
if(formInscription){
formInscription.addEventListener("submit",
    (e)=>{
        e.preventDefault()
        let infos=Object.fromEntries(new FormData(formInscription))
        if(infos.motdepasse!==infos.confirmation){
            alert("les mots de passe doivent etre les meme")
          return
        }
        if(VerifierEmail(infos.email)){
            alert("EMAIL DEJA UTILISER")
            return
        }
        else{
            AjouterUtilisateur(infos)
            alert("Inscription réussie !")
            formInscription.reset()
            window.location.href="connexion.html"
        }

    }
)
}

let formConnexion=document.getElementById("formConnexion")
if(formConnexion){
    formConnexion.addEventListener("submit",(e)=>{
    e.preventDefault()
    alert("l formulaire fonctionne")
    let resultat=Object.fromEntries(new FormData(formConnexion))
    if(Connexion(resultat.email,resultat.motdepasse)){
        window.location.href="dashboard.html"
    }else{
      alert("Information incorect")
    }

})
}
