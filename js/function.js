const Key="MA CLE"
 export function Infos(val){
 localStorage.setItem(Key,JSON.stringify(val))
}
 export function Enregistrer(){
     return JSON.parse(localStorage.getItem(Key))
}
export function AjouterUtilisateur(nouvelUtilisateur) {
    let utilisateur = Enregistrer() || []
    utilisateur.push(nouvelUtilisateur)
    Infos(utilisateur)

}
export function VerifierEmail(email) {
     let tableau=Enregistrer()||[]
     let resultat=tableau.find((e)=>{
      return email===e.email
     })
     return resultat
}
export function Connexion(email,motdepasse) {
     let tableau=Enregistrer()||[]
     let resultat=tableau.find((e)=>{
      return email===e.email &&motdepasse===e.motdepasse
     })
     return resultat
     
}