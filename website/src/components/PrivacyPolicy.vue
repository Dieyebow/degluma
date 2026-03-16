<script setup>
import Header from './Header.vue'
import Footer from './Footer.vue'
</script>

<template>
  <div class="privacy-page">
    <Header />
    
    <main class="privacy-content container">
      <router-link to="/" class="back-btn">
        ← Retour à l'accueil
      </router-link>

      <h1 class="privacy-title">POLITIQUE DE CONFIDENTIALITÉ – DEGLUMA</h1>
      
      <section class="privacy-section">
        <h2>Article 1 – Cadre légal</h2>
        <p>La présente politique de confidentialité est établie conformément à la Loi n° 2008-12 du 25 janvier 2008 relative à la protection des données à caractère personnel au Sénégal, ainsi qu’aux textes réglementaires en vigueur.</p>
        <p>Degluma s’engage à assurer la protection, la confidentialité et la sécurité des données personnelles des consultants conformément aux exigences de la Commission de Protection des Données Personnelles (CDP).</p>
      </section>

      <section class="privacy-section">
        <h2>Article 2 – Nature des données collectées</h2>
        <p>Dans le cadre de son activité, Degluma peut collecter les données suivantes :</p>
        <ul>
          <li>Identité (nom, prénom ou pseudonyme)</li>
          <li>Numéro de téléphone</li>
          <li>Adresse électronique</li>
          <li>Données sociales et psychosociales nécessaires au suivi</li>
          <li>Informations communiquées volontairement par le consultant</li>
        </ul>
        <p>Certaines données peuvent être considérées comme données sensibles au sens de la loi (état psychologique, situation familiale, etc.)</p>
      </section>

      <section class="privacy-section">
        <h2>Article 3 – Finalités du traitement</h2>
        <p>Les données collectées sont exclusivement utilisées pour :</p>
        <ul>
          <li>L’enregistrement et la gestion des demandes</li>
          <li>L’accompagnement psychosocial</li>
          <li>L’orientation vers des services compétents</li>
          <li>Le suivi des dossiers via un système CRM sécurisé</li>
        </ul>
        <p>Aucune donnée n’est vendue, cédée ou utilisée à des fins commerciales.</p>
      </section>

      <section class="privacy-section">
        <h2>Article 4 – Procédure de traitement</h2>
        <p>Les demandes reçues via :</p>
        <ul>
          <li>Le site web</li>
          <li>Facebook</li>
          <li>Twitter</li>
          <li>WhatsApp</li>
          <li>Le numéro téléphonique officiel Sont enregistrées par le gestionnaire de la plateforme.</li>
        </ul>
        <p>Une fiche descriptive est créée et intégrée dans un système sécurisé (CRM).</p>
        <p>L’accès à ces informations est strictement limité aux travailleurs sociaux, psychologues et médiateurs familiaux autorisés.</p>
      </section>

      <section class="privacy-section">
        <h2>Article 5 – Confidentialité et secret professionnel</h2>
        <p>Les membres de l’équipe Degluma sont soumis :</p>
        <ul>
          <li>Au secret professionnel</li>
          <li>Au Code de déontologie du travail social</li>
          <li>Aux principes éthiques de la pratique psychologique</li>
        </ul>
        <p>Conformément à l’article 7 de la Loi 2008-12, les données sont traitées de manière :</p>
        <ul>
          <li>Licite</li>
          <li>Loyale</li>
          <li>Transparente</li>
          <li>Proportionnée à la finalité poursuivie</li>
        </ul>
        <p>La confidentialité ne peut être levée que dans les cas suivants :</p>
        <ul>
          <li>Danger grave et imminent pour la personne concernée ou pour autrui</li>
          <li>Réquisition légale émanant d’une autorité judiciaire compétente</li>
        </ul>
      </section>

      <section class="privacy-section">
        <h2>Article 6 – Sécurité des données</h2>
        <p>Degluma met en œuvre des mesures techniques et organisationnelles appropriées pour garantir :</p>
        <ul>
          <li>La protection contre l’accès non autorisé</li>
          <li>La prévention de la perte ou destruction des données</li>
          <li>La sécurisation des communications téléphoniques dédiées</li>
          <li>Un accès restreint aux dossiers via identifiants professionnels</li>
        </ul>
      </section>

      <section class="privacy-section">
        <h2>Article 7 – Durée de conservation</h2>
        <p>Les données personnelles sont conservées uniquement pour la durée nécessaire au suivi du consultant et conformément aux obligations légales applicables au Sénégal.</p>
      </section>

      <section class="privacy-section">
        <h2>Article 9 – Droits des consultants</h2>
        <p>Conformément à la Loi n° 2008-12, toute personne dispose des droits suivants :</p>
        <ul>
          <li>Droit d’accès à ses données</li>
          <li>Droit de rectification</li>
          <li>Droit d’opposition</li>
          <li>Droit à l’effacement, sous réserve des obligations légales</li>
        </ul>
        <p>Toute demande peut être adressée à : <a href="mailto:deglumap@gmail.com">deglumap@gmail.com</a></p>
      </section>
      
      <section class="privacy-section">
        <h2>Article 10 – Consentement</h2>
        <p>En utilisant les services de Degluma, le consultant :</p>
        <ul>
          <li>Reconnaît avoir pris connaissance de la présente politique</li>
          <li>Consent expressément au traitement de ses données</li>
          <li>Accepte que ses informations soient utilisées dans le cadre strict de l’accompagnement psychosocial</li>
        </ul>
        <p>Une validation explicite (case à cocher) est requise avant toute prise en charge.</p>
      </section>
      
      <div class="bottom-action">
        <button @click="closePolicy" class="btn btn-primary">Retour à l'accueil</button>
      </div>

    </main>
    <Footer @open-policy="() => {}" />
  </div>
</template>

<style scoped>
.privacy-page {
  background-color: var(--color-background);
  min-height: 100vh;
}

.privacy-content {
  padding-top: 8rem; /* Header space */
  padding-bottom: 4rem;
  max-width: 800px;
  margin: 0 auto;
}

.back-btn {
  background: none;
  border: none;
  font-family: var(--font-heading);
  color: var(--color-primary);
  font-weight: 600;
  cursor: pointer;
  margin-bottom: 2rem;
  display: inline-block;
  padding: 0;
  font-size: 1.1rem;
}

.back-btn:hover {
  text-decoration: underline;
}

.privacy-title {
  font-family: var(--font-heading);
  color: var(--color-primary-dark);
  font-size: 2.5rem;
  margin-bottom: 3rem;
  text-align: center;
}

.privacy-section {
  margin-bottom: 2.5rem;
  background-color: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: var(--shadow-sm);
}

.privacy-section h2 {
  font-family: var(--font-heading);
  color: var(--color-primary);
  font-size: 1.5rem;
  margin-bottom: 1rem;
  border-bottom: 2px solid var(--color-accent-light);
  padding-bottom: 0.5rem;
  display: inline-block;
}

.privacy-section p, .privacy-section ul li {
  font-family: var(--font-body);
  color: var(--color-text);
  line-height: 1.8;
  font-size: 1.05rem;
}

.privacy-section ul {
  padding-left: 1.5rem;
  margin: 1rem 0;
}

.privacy-section ul li {
  margin-bottom: 0.5rem;
  list-style-type: disc;
}

.bottom-action {
  text-align: center;
  margin-top: 3rem;
}

a {
  color: var(--color-primary);
  font-weight: 600;
  text-decoration: none;
}

a:hover {
  text-decoration: underline;
}
</style>
