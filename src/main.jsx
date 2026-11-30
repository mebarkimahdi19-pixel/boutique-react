import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
// import Badge1 from './Badge1'
// import Resultat from './resultat'


// import Resultat1 from './Resultat1'
// import Resultat2 from './resultat2'
// import Badge from './Badge'
// import Accueil from './Accueil'
// import Notification from './Notification'
// import StatutCommande from './StatutCommande'
// import Profil from '../Profil'




createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    {/* <header/>
    <footer/> */}
    {/* <StatutCommande/> */}


     {/* <Resultat nom="mahdi" note={16} />
     <Resultat nom="zakaria" note={18} />
     <Resultat nom="Sara" note={4} /> */}



     {/* <Resultat1 nom="mahdi" note={16} absences={2} />
     <Resultat2 nom="zakaria" note={18} absences={0} /> */}

     {/* <Badge titre="casque" nouveau={true} />
     <Badge titre="PC" nouveau={false} /> */}



{/* 
    <Accueil nom="mahdi" connecte={true} />
    <Accueil nom="anis" connecte={false} /> */}


{/* 
<Notification nombre={5} />
<Notification nombre={0} /> */}


{/* <StatutCommande statut="attente" />
<StatutCommande statut="expédition" />
<StatutCommande statut="livraison" />
<StatutCommande statut="inconnu" /> */}




{/* <Profil nom="Alice" bio="Développeuse React passionnée." />
<Profil nom="Bob" /> */}



  </StrictMode>,
)