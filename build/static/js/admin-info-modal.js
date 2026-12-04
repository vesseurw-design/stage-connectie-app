/**
 * Admin Handleiding Modal met Live Zoekfunctie & Overzichtelijke Onderwerpen
 * Gebaseerd op HANDLEIDING_ADMIN.md (Versie 2026)
 */

(function () {
    const adminTopicsHTML = `
                <!-- 1. Hoofddashboard & Printrapportages -->
                <div class="admin-info-topic bg-blue-50/60 border border-blue-100 rounded-2xl p-4 transition hover:border-blue-200"
                    data-keywords="inloggen hoofddashboard dashboard live synchronisatie statistieken filter printrapportages totaaloverzicht formulier per stagiair stageperiode examendossier verklaring stage-uren admin-login">
                    <div class="flex items-center justify-between cursor-pointer" onclick="toggleAdminTopic(this)">
                        <div>
                            <h4 class="font-bold text-gray-800 text-sm">1. Hoofddashboard, Live Overzicht &amp; Printrapportages</h4>
                            <p class="text-xs text-gray-500">Real-time statistieken, filters, Totaaloverzicht &amp; Formulier per stagiair</p>
                        </div>
                        <span class="text-gray-400 font-bold text-lg transform transition-transform duration-200 icon">▼</span>
                    </div>
                    <div class="topic-content hidden mt-3 pt-3 border-t border-blue-100 text-xs text-gray-600 space-y-2 leading-relaxed">
                        <p><strong>Hoofddashboard &amp; live synchronisatie:</strong></p>
                        <ul class="list-disc pl-4 space-y-1">
                            <li><strong>Statistiektegels bovenaan:</strong> direct overzicht van het aantal stagiairs dat op de gekozen dag aanwezig, afwezig, ziek of te laat is.</li>
                            <li><strong>Filters:</strong> filter de tabel direct op datum, klas, stagebedrijf of aanwezigheidsstatus (inclusief <em>Te bevestigen</em> en <em>Niet ingevuld</em>).</li>
                            <li><strong>Live tabel:</strong> nieuwe invoer van bedrijven en stagiairs verschijnt automatisch in beeld.</li>
                        </ul>
                        <p><strong>Directe knoppen boven de tabel:</strong></p>
                        <ul class="list-disc pl-4 space-y-1">
                            <li><strong>Stageovereenkomsten (PDF):</strong> opent het centrale overzicht om LVS-contracten te uploaden, ondertekenen, printen en AVG-veilig te wissen.</li>
                            <li><strong>Totaaloverzicht:</strong> print een totaaloverzicht van alle stagiairs over een zelfgekozen datumreeks.</li>
                            <li><strong>Formulier per stagiair (Examendossier):</strong> print een individueel aanwezigheidsformulier, inclusief de voorpagina <em>Verklaring Stage-uren &amp; Aanwezigheid (ten behoeve van het examendossier)</em>. Met de knop <strong>Stageperiode</strong> vul je automatisch de start- en einddatum van de leerling in.</li>
                        </ul>
                    </div>
                </div>

                <!-- 2. Stagiairs Beheer: Toevoegen, Vervolgstages & Uitnodigingsmail -->
                <div class="admin-info-topic bg-indigo-50/60 border border-indigo-100 rounded-2xl p-4 transition hover:border-indigo-200"
                    data-keywords="stagiairs beheer nieuwe stagiair bewerken wachtwoord stagebedrijf 1 2 3 4 vervolgstage extra stage zoeken zoekveld startdatum einddatum stagedagen uitnodigingsmail nieuw gekoppeld al gekoppeld uitschrijfdatum avg">
                    <div class="flex items-center justify-between cursor-pointer" onclick="toggleAdminTopic(this)">
                        <div>
                            <h4 class="font-bold text-gray-800 text-sm">2. Stagiairs Beheer: Koppelen, Vervolgstages &amp; Uitnodigingsmail</h4>
                            <p class="text-xs text-gray-500">Zoekveld bij bedrijven, 2e/3e/4e vervolgstages &amp; mailkeuze per bedrijf</p>
                        </div>
                        <span class="text-gray-400 font-bold text-lg transform transition-transform duration-200 icon">▼</span>
                    </div>
                    <div class="topic-content hidden mt-3 pt-3 border-t border-indigo-100 text-xs text-gray-600 space-y-2 leading-relaxed">
                        <p>Klik in het hoofdmenu op <strong>Stagiairs Beheer</strong> en kies <strong>Nieuwe Stagiair</strong> of <strong>Bewerk</strong>:</p>
                        <ul class="list-disc pl-4 space-y-1.5">
                            <li><strong>Basisgegevens &amp; wachtwoord:</strong> vul naam, e-mailadres, klas, schooljaar, een wachtwoord (minimaal 6 tekens) en eventueel het stagiairnummer (optioneel) in.</li>
                            <li><strong>Stagebedrijf zoeken &amp; koppelen:</strong> gebruik het zoekveld boven het rolmenu om snel een bedrijf te vinden, vink de stagedagen aan (Ma t/m Vr) en vul de eigen <strong>Startdatum</strong> en <strong>Einddatum</strong> in.</li>
                            <li><strong>2e, 3e, 4e of meer vervolgstages:</strong> gebruik Stagebedrijf 2 of klik op <strong>+ Extra vervolgstage / stagebedrijf toevoegen</strong>. Laat eerdere stages staan met hun oorspronkelijke start- en einddatum, zodat alle historie en uitdraaien bewaard blijven. Alle portalen en de vrijdagmail schakelen op datum automatisch over.</li>
                            <li><strong>Uitnodigingsmail per gekoppeld bedrijf:</strong> onderaan staat het paarse vak <em>Direct uitnodigingsmail sturen naar gekoppeld stagebedrijf</em>. Bij een nieuw gekoppeld bedrijf staat dit standaard AAN; bij meerdere bedrijven kun je <strong>per bedrijf apart</strong> aanvinken wie de mail krijgt (<em>Nieuw gekoppeld</em> vs. <em>Al gekoppeld</em>). Mislukt verzenden (bijv. door een ontbrekend e-mailadres), dan verschijnt direct een waarschuwing.</li>
                            <li><strong>Uitschrijfdatum (AVG):</strong> vul de verwachte uitschrijfdatum in; 1 jaar na deze datum worden gegevens verwijderd.</li>
                        </ul>
                    </div>
                </div>

                <!-- 3. Aanwezigheidshistorie, Editor & Schooljaarmigratie -->
                <div class="admin-info-topic bg-sky-50/60 border border-sky-100 rounded-2xl p-4 transition hover:border-sky-200"
                    data-keywords="aanwezigheid editor historie corrigeren toevoegen verleden datum verwijderen schooljaar batchmigratie overzetten">
                    <div class="flex items-center justify-between cursor-pointer" onclick="toggleAdminTopic(this)">
                        <div>
                            <h4 class="font-bold text-gray-800 text-sm">3. Aanwezigheid Editor &amp; Schooljaarmigratie</h4>
                            <p class="text-xs text-gray-500">Verleden datums toevoegen/wijzigen &amp; leerlingen overzetten naar nieuw schooljaar</p>
                        </div>
                        <span class="text-gray-400 font-bold text-lg transform transition-transform duration-200 icon">▼</span>
                    </div>
                    <div class="topic-content hidden mt-3 pt-3 border-t border-sky-100 text-xs text-gray-600 space-y-2 leading-relaxed">
                        <p><strong>Aanwezigheidshistorie per stagiair (knop Aanwezigheid):</strong></p>
                        <ul class="list-disc pl-4 space-y-1">
                            <li><strong>Statistieken:</strong> direct overzicht van alle dagen aanwezig, afwezig, ziek, te laat en te bevestigen (inclusief uren).</li>
                            <li><strong>Verleden datum toevoegen:</strong> kies bovenin een datum en status en klik op <strong>Toevoegen</strong>.</li>
                            <li><strong>Status aanpassen of verwijderen:</strong> wijzig via het dropdown-menu per datum direct naar Aanwezig, Afwezig, Ziek, Te laat of Te bevestigen (of verwijder de registratie).</li>
                        </ul>
                        <p><strong>Schooljaren &amp; schooljaarmigratie:</strong></p>
                        <ul class="list-disc pl-4 space-y-1">
                            <li><strong>Zoeken &amp; filteren:</strong> filter in Stagiairs Beheer snel op naam, e-mailadres, klas of schooljaar (bijv. 2026-2027).</li>
                            <li><strong>In bulk overzetten (leeg beginnen in nieuw jaar):</strong> klik bovenaan in Stagiairs Beheer op <strong>📅 Schooljaar Migratie</strong>. Kies het oude en nieuwe schooljaar en laat het vinkje <em>Huidige stagebedrijven archiveren naar Stagehistorie</em> aan staan. De oude stages worden dan netjes gearchiveerd en de leerlingen starten zonder actieve stagebedrijven in het nieuwe jaar (terwijl aanwezigheid en dagverslagen bewaard blijven).</li>
                            <li><strong>Gelopen stages inzien (📜 Historie):</strong> klik achter een leerling op <strong>📜 Historie</strong> om alle actieve én gearchiveerde stages per schooljaar te bekijken (inclusief gewerkte dagen/uren en printknop).</li>
                            <li><strong>Per stagiair of nieuwe lichting:</strong> pas via <strong>Bewerk</strong> handmatig het <em>Schooljaar</em> of de nieuwe <em>Klas</em> aan, of importeer nieuwe leerlingen via <strong>📥 CSV Import</strong>.</li>
                        </ul>
                    </div>
                </div>

                <!-- 4. Digitale Stageovereenkomsten & AVG-Veiligheidsslot -->
                <div class="admin-info-topic bg-emerald-50/60 border border-emerald-100 rounded-2xl p-4 transition hover:border-emerald-200"
                    data-keywords="stageovereenkomst overeenkomst pdf lvs ondertekenen 4 partijen handtekening tekenen typen avg veiligheidsslot wissen printen downloaden doorgeefluik">
                    <div class="flex items-center justify-between cursor-pointer" onclick="toggleAdminTopic(this)">
                        <div>
                            <h4 class="font-bold text-gray-800 text-sm">4. Digitale Stageovereenkomsten (PDF) &amp; AVG-Veiligheidsslot</h4>
                            <p class="text-xs text-gray-500">4-partijen ondertekening, LVS-upload en veilig wissen van PDF's</p>
                        </div>
                        <span class="text-gray-400 font-bold text-lg transform transition-transform duration-200 icon">▼</span>
                    </div>
                    <div class="topic-content hidden mt-3 pt-3 border-t border-emerald-100 text-xs text-gray-600 space-y-2 leading-relaxed">
                        <p>Te openen via <strong>Stageovereenkomsten (PDF)</strong> op het dashboard of via <strong>Overeenkomst</strong> in Stagiairs Beheer:</p>
                        <ol class="list-decimal pl-4 space-y-1">
                            <li><strong>Uploaden:</strong> klik op <em>Upload PDF uit LVS</em> en kies het PDF-contract.</li>
                            <li><strong>Ondertekenen (4 partijen):</strong> School/Begeleider (Admin- of Begeleidersportaal), Stagebedrijf (Bedrijvenportaal), Stagiair en Ouder/Verzorger (beide in het Stagiairportaal). Kan met vinger/muis én door de naam te typen (zonder touchscreen).</li>
                            <li><strong>AVG-Veiligheidsslot (Doorgeefluik):</strong> zodra 4/4 partijen hebben getekend, klik je eerst op <strong>Print / Download</strong> om de PDF in het LVS op te slaan. Pas daarna wordt <strong>PDF definitief wissen (AVG)</strong> ontgrendeld.</li>
                            <li><strong>Resultaat:</strong> het PDF-bestand (met o.a. woonadres) wordt definitief gewist, terwijl de groene status <em>Stageovereenkomst Afgerond &amp; AVG-gearchiveerd</em> bewaard blijft.</li>
                        </ol>
                    </div>
                </div>

                <!-- 5. Stagebedrijven Beheer -->
                <div class="admin-info-topic bg-purple-50/60 border border-purple-100 rounded-2xl p-4 transition hover:border-purple-200"
                    data-keywords="stagebedrijven beheer nieuw stagebedrijf zoeken zoekbalk collega extra e-mailadres mail uitnodigingsmail preview portaal csv export">
                    <div class="flex items-center justify-between cursor-pointer" onclick="toggleAdminTopic(this)">
                        <div>
                            <h4 class="font-bold text-gray-800 text-sm">5. Stagebedrijven Beheer (Zoeken, Mailen, Preview &amp; Export)</h4>
                            <p class="text-xs text-gray-500">Bedrijven zoeken, collega-e-mail, handmatig uitnodigen &amp; CSV-export</p>
                        </div>
                        <span class="text-gray-400 font-bold text-lg transform transition-transform duration-200 icon">▼</span>
                    </div>
                    <div class="topic-content hidden mt-3 pt-3 border-t border-purple-100 text-xs text-gray-600 space-y-2 leading-relaxed">
                        <ul class="list-disc pl-4 space-y-1.5">
                            <li><strong>Bedrijf toevoegen/bewerken:</strong> vul bedrijfsnaam, branche, contactpersoon, verplicht telefoonnummer en primair e-mailadres in.</li>
                            <li><strong>Extra e-mailadres collega:</strong> vul een tweede (of meerdere, komma-gescheiden) e-mailadres in zodat ook een collega op de werkvloer kan inloggen en de vrijdagmail ontvangt.</li>
                            <li><strong>Direct uitnodigingsmail versturen:</strong> staat bij nieuw/bewerken standaard UIT zodat je bedrijven vooraf kunt klaarzetten. Vink aan om direct te mailen, gebruik later de paarse knop <strong>Mail</strong>, of laat de mail automatisch meegaan bij het koppelen in Stagiairs Beheer.</li>
                            <li><strong>Zoekbalk, Preview &amp; Export:</strong> zoek snel op bedrijfsnaam, begeleider, e-mail of branche; bekijk met <strong>Preview</strong> het bedrijfsportaal zonder wachtwoord; download alles met <strong>Exporteer CSV</strong>.</li>
                        </ul>
                    </div>
                </div>

                <!-- 6. Stagebegeleiders, Branches & Demo Toegang -->
                <div class="admin-info-topic bg-teal-50/60 border border-teal-100 rounded-2xl p-4 transition hover:border-teal-200"
                    data-keywords="begeleiders beheer docent stagecoach whatsapp activatiemail branches sectoren demo toegang codes">
                    <div class="flex items-center justify-between cursor-pointer" onclick="toggleAdminTopic(this)">
                        <div>
                            <h4 class="font-bold text-gray-800 text-sm">6. Stagebegeleiders Beheer &amp; Branches</h4>
                            <p class="text-xs text-gray-500">Docenten toevoegen, WhatsApp-koppeling &amp; schoolspecifieke sectoren</p>
                        </div>
                        <span class="text-gray-400 font-bold text-lg transform transition-transform duration-200 icon">▼</span>
                    </div>
                    <div class="topic-content hidden mt-3 pt-3 border-t border-teal-100 text-xs text-gray-600 space-y-2 leading-relaxed">
                        <p><strong>Begeleiders Beheer:</strong> klik op <strong>Nieuwe Begeleider</strong>, vul naam, school e-mailadres en telefoonnummer in en vink eventueel <strong>WhatsApp beschikbaar</strong> aan (zodat bedrijven en stagiairs via een WhatsApp-knop kunnen berichten). Bij Opslaan wordt het account aangemaakt en de activatiemail verstuurd.</p>
                        <p><strong>Branches:</strong> pas onder <strong>Branches</strong> de sectoren aan op de opleidingen/richtingen van school (zoals Automotive, Logistiek, Horeca, Detailhandel, Zorg).</p>
                    </div>
                </div>

                <!-- 7. CSV Bulk Import & Uitgestelde Uitnodigingen -->
                <div class="admin-info-topic bg-amber-50/60 border border-amber-100 rounded-2xl p-4 transition hover:border-amber-200"
                    data-keywords="csv import importeer bulk nieuw schooljaar uitgestelde uitnodigingen achteraf versturen welkomstmail accounts behouden">
                    <div class="flex items-center justify-between cursor-pointer" onclick="toggleAdminTopic(this)">
                        <div>
                            <h4 class="font-bold text-gray-800 text-sm">7. CSV Bulk Import &amp; Uitgestelde Uitnodigingen</h4>
                            <p class="text-xs text-gray-500">Snel een nieuw schooljaar inrichten en uitnodigingen later in bulk sturen</p>
                        </div>
                        <span class="text-gray-400 font-bold text-lg transform transition-transform duration-200 icon">▼</span>
                    </div>
                    <div class="topic-content hidden mt-3 pt-3 border-t border-amber-100 text-xs text-gray-600 space-y-2 leading-relaxed">
                        <ul class="list-disc pl-4 space-y-1.5">
                            <li><strong>Importeer CSV:</strong> aparte importeurs voor Stagiairs, Bedrijven en Begeleiders met automatische herkenning en koppeling.</li>
                            <li><strong>Behoud van accounts:</strong> bij opnieuw importeren blijven bestaande accounts en wachtwoorden van actieve gebruikers behouden.</li>
                            <li><strong>Uitnodigingen achteraf versturen:</strong> vink tijdens de voorbereiding <em>Stuur direct welkomstmail</em> uit. Bij de start van het schooljaar verstuur je alle uitnodigingen in één keer via <strong>Uitnodigingen Achteraf Versturen</strong>.</li>
                        </ul>
                    </div>
                </div>

                <!-- 8. Vakanties & Automatische Herinneringen -->
                <div class="admin-info-topic bg-pink-50/60 border border-pink-100 rounded-2xl p-4 transition hover:border-pink-200"
                    data-keywords="vakanties schoolvakantie herinnering 17:00 pushmelding vrijdagmail 1-klik goedkeuren stageperiode">
                    <div class="flex items-center justify-between cursor-pointer" onclick="toggleAdminTopic(this)">
                        <div>
                            <h4 class="font-bold text-gray-800 text-sm">8. Vakanties &amp; Automatische Herinneringen</h4>
                            <p class="text-xs text-gray-500">Schoolvakanties instellen, 17:00 uur seintje &amp; vrijdag-goedkeurmail</p>
                        </div>
                        <span class="text-gray-400 font-bold text-lg transform transition-transform duration-200 icon">▼</span>
                    </div>
                    <div class="topic-content hidden mt-3 pt-3 border-t border-pink-100 text-xs text-gray-600 space-y-2 leading-relaxed">
                        <p>Onder <strong>Vakanties</strong> stel je de officiële schoolvakanties in (naam, startdatum en einddatum).</p>
                        <ul class="list-disc pl-4 space-y-1.5">
                            <li><strong>Stagiairs (17:00 uur):</strong> ontvangen alleen op ingeroosterde stagedagen binnen hun actieve stageperiode om 17:00 uur een melding als er die dag nog niets is ingevuld.</li>
                            <li><strong>Stagebedrijven (vrijdagmiddag):</strong> ontvangen alleen een mail als er binnen hun actieve stageperiode nog openstaande/niet-goedgekeurde stagedagen zijn. Met de groene knop keuren ze de week met 1 klik goed.</li>
                            <li><strong>Vakanties &amp; buiten stageperiode:</strong> tijdens geregistreerde schoolvakanties en buiten de start-/einddatum worden geen herinneringen verstuurd.</li>
                        </ul>
                    </div>
                </div>

                <!-- 9. AVG-Bewaartermijn, Toegangsbeheer & Support -->
                <div class="admin-info-topic bg-slate-50/80 border border-slate-200 rounded-2xl p-4 transition hover:border-slate-300"
                    data-keywords="avg gdpr bewaartermijn 1 jaar schonen uitschrijfdatum inloggen wachtwoord vergeten collega toegang support helpdesk contact">
                    <div class="flex items-center justify-between cursor-pointer" onclick="toggleAdminTopic(this)">
                        <div>
                            <h4 class="font-bold text-gray-800 text-sm">9. AVG-Bewaartermijn, Inloggen per Doelgroep &amp; Support</h4>
                            <p class="text-xs text-gray-500">1-jaar bewaartermijn, wachtwoordbeleid per rol &amp; contactgegevens</p>
                        </div>
                        <span class="text-gray-400 font-bold text-lg transform transition-transform duration-200 icon">▼</span>
                    </div>
                    <div class="topic-content hidden mt-3 pt-3 border-t border-slate-200 text-xs text-gray-600 space-y-2 leading-relaxed">
                        <p><strong>AVG-bewaartermijn:</strong></p>
                        <ul class="list-disc pl-4 space-y-1">
                            <li>Stagiairgegevens en aanwezigheid worden exact <strong>1 jaar na de uitschrijfdatum</strong> verwijderd.</li>
                            <li>Stageovereenkomsten (PDF) worden direct na ondertekening en printen voor het LVS gewist via het AVG-veiligheidsslot.</li>
                        </ul>
                        <p><strong>Inloggen per doelgroep:</strong></p>
                        <ul class="list-disc pl-4 space-y-1">
                            <li><strong>Stagebedrijven:</strong> wachtwoordloos via 1-klik link in de uitnodigings-/vrijdagmail of via <code class="bg-slate-100 px-1 rounded">login.html</code> (en via <em>Collega toegang</em> in het portaal).</li>
                            <li><strong>Begeleiders &amp; Admins:</strong> met e-mail en wachtwoord; zelf te herstellen via <em>Wachtwoord vergeten</em>.</li>
                            <li><strong>Stagiairs:</strong> met het door school verstrekte wachtwoord; bij verlies stelt de Admin in Stagiairs Beheer een nieuw wachtwoord in.</li>
                        </ul>
                        <p class="pt-1 text-gray-500"><strong>Support:</strong> <a href="mailto:support@stageconnectie.nl" class="text-indigo-600 font-semibold hover:underline">support@stageconnectie.nl</a> • <a href="https://stageconnectie.nl" target="_blank" rel="noopener noreferrer" class="text-indigo-600 font-semibold hover:underline">stageconnectie.nl</a></p>
                    </div>
                </div>
    `;

    const modalHTML = `
    <!-- Admin Handleiding Modal -->
    <div id="admin-info-modal" class="fixed inset-0 bg-gray-900/60 backdrop-blur-sm z-[100] hidden flex items-center justify-center p-3 sm:p-4 transition-opacity duration-300">
        <div class="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[88vh] flex flex-col overflow-hidden border border-gray-100" id="admin-info-modal-card">

            <!-- Modal Header -->
            <div class="bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-700 text-white p-5 sm:p-6 relative">
                <button type="button" onclick="closeAdminInfoModal()" aria-label="Sluiten"
                    class="absolute top-4 right-4 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-full p-2 transition">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                    </svg>
                </button>
                <div class="pr-8">
                    <h3 class="text-xl font-bold">Handleiding Beheerders (Admins)</h3>
                    <p class="text-xs text-blue-100 mt-0.5">StageConnectie • Inrichting, Beheer, Overeenkomsten &amp; AVG</p>
                </div>

                <!-- Zoekbalk -->
                <div class="mt-4 relative">
                    <input type="text" id="admin-info-search-input" onkeyup="filterAdminInfoTopics()"
                        placeholder="Zoek op trefwoord (bijv. vervolgstage, overeenkomst, AVG, CSV, vakantie)..."
                        class="w-full bg-white text-gray-800 placeholder-gray-400 text-sm font-medium px-4 py-3 pl-11 rounded-2xl shadow-inner outline-none focus:ring-4 focus:ring-purple-300 transition">
                    <svg class="w-5 h-5 text-gray-400 absolute left-3.5 top-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                    </svg>
                </div>
            </div>

            <!-- Modal Content (Scrollbaar) -->
            <div class="p-4 sm:p-6 overflow-y-auto flex-1 space-y-3" id="admin-info-topics-container">
                ${adminTopicsHTML}

                <!-- Geen resultaten -->
                <div id="no-admin-info-results" class="hidden text-center py-8 text-gray-400">
                    <p class="text-sm font-semibold">Geen onderwerpen gevonden voor deze zoekopdracht.</p>
                    <p class="text-xs text-gray-400 mt-1">Probeer een ander zoekwoord zoals 'vervolgstage', 'overeenkomst', 'CSV' of 'AVG'.</p>
                </div>
            </div>

            <!-- Modal Footer -->
            <div class="bg-gray-50 px-6 py-4 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-3">
                <span class="text-xs text-gray-400">Tip: Klik op een hoofdstuk om de details te openen of zoek op trefwoord.</span>
                <div class="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                    <button type="button" onclick="printAdminInfoModal()" class="w-full sm:w-auto px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs transition flex items-center justify-center gap-1.5 shadow-sm">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"></path>
                        </svg>
                        Printen / PDF
                    </button>
                    <button type="button" onclick="closeAdminInfoModal()" class="w-full sm:w-auto px-6 py-2.5 bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold rounded-xl text-xs transition">
                        Sluiten
                    </button>
                </div>
            </div>
        </div>
    </div>
    `;

    function injectModal() {
        if (!document.getElementById('admin-info-modal')) {
            const div = document.createElement('div');
            div.innerHTML = modalHTML;
            const modalEl = div.firstElementChild;
            modalEl.addEventListener('click', function (e) {
                if (e.target === modalEl) {
                    window.closeAdminInfoModal();
                }
            });
            document.body.appendChild(modalEl);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', injectModal);
    } else {
        injectModal();
    }

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            const modal = document.getElementById('admin-info-modal');
            if (modal && !modal.classList.contains('hidden')) {
                window.closeAdminInfoModal();
            }
        }
    });

    window.openAdminInfoModal = function () {
        injectModal();
        const modal = document.getElementById('admin-info-modal');
        if (modal) {
            modal.classList.remove('hidden');
            const searchInput = document.getElementById('admin-info-search-input');
            if (searchInput) {
                searchInput.value = '';
                window.filterAdminInfoTopics();
                setTimeout(() => searchInput.focus(), 100);
            }
        }
    };

    window.closeAdminInfoModal = function () {
        const modal = document.getElementById('admin-info-modal');
        if (modal) {
            modal.classList.add('hidden');
        }
    };

    window.toggleAdminTopic = function (element) {
        const parent = element.closest('.admin-info-topic');
        const content = parent.querySelector('.topic-content');
        const icon = parent.querySelector('.icon');

        if (content.classList.contains('hidden')) {
            content.classList.remove('hidden');
            icon.style.transform = 'rotate(180deg)';
        } else {
            content.classList.add('hidden');
            icon.style.transform = 'rotate(0deg)';
        }
    };

    window.filterAdminInfoTopics = function () {
        const input = document.getElementById('admin-info-search-input');
        if (!input) return;
        const filter = input.value.toLowerCase().trim();
        const topics = document.querySelectorAll('.admin-info-topic');
        let visibleCount = 0;

        topics.forEach(topic => {
            const text = topic.textContent.toLowerCase();
            const keywords = (topic.dataset.keywords || '').toLowerCase();

            if (filter === '' || text.includes(filter) || keywords.includes(filter)) {
                topic.classList.remove('hidden');
                visibleCount++;
                const content = topic.querySelector('.topic-content');
                const icon = topic.querySelector('.icon');
                if (filter.length > 1) {
                    if (content) content.classList.remove('hidden');
                    if (icon) icon.style.transform = 'rotate(180deg)';
                } else if (filter === '') {
                    if (content) content.classList.add('hidden');
                    if (icon) icon.style.transform = 'rotate(0deg)';
                }
            } else {
                topic.classList.add('hidden');
            }
        });

        const noResults = document.getElementById('no-admin-info-results');
        if (noResults) {
            if (visibleCount === 0) {
                noResults.classList.remove('hidden');
            } else {
                noResults.classList.add('hidden');
            }
        }
    };

    window.printAdminInfoModal = function () {
        const topics = Array.from(document.querySelectorAll('#admin-info-topics-container .admin-info-topic'));
        const sectionsHTML = topics.map(topic => {
            const title = topic.querySelector('h4')?.innerHTML || '';
            const subtitle = topic.querySelector('p')?.innerHTML || '';
            const content = topic.querySelector('.topic-content')?.innerHTML || '';
            return `
                <section class="section">
                    <h2>${title}</h2>
                    ${subtitle ? `<p class="subtitle">${subtitle}</p>` : ''}
                    <div class="content">${content}</div>
                </section>
            `;
        }).join('');

        const printWin = window.open('', '_blank', 'width=900,height=700');
        if (!printWin) {
            alert('Sta pop-ups toe in je browser om de handleiding te printen.');
            return;
        }

        printWin.document.open();
        printWin.document.write(`<!DOCTYPE html>
<html lang="nl">
<head>
    <meta charset="UTF-8">
    <title>Handleiding Beheerders (Admins) - StageConnectie</title>
    <style>
        body {
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
            color: #1f2937;
            line-height: 1.5;
            margin: 28px 36px;
            font-size: 12px;
        }
        .doc-header {
            border-bottom: 2px solid #4f46e5;
            padding-bottom: 12px;
            margin-bottom: 20px;
        }
        .doc-header h1 {
            margin: 0;
            font-size: 20px;
            color: #1e1b4b;
        }
        .doc-header p {
            margin: 4px 0 0;
            font-size: 12px;
            color: #6b7280;
        }
        .section {
            border: 1px solid #e5e7eb;
            border-radius: 8px;
            padding: 12px 16px;
            margin-bottom: 14px;
            page-break-inside: avoid;
            break-inside: avoid;
        }
        .section h2 {
            margin: 0 0 2px;
            font-size: 14px;
            color: #111827;
        }
        .section .subtitle {
            margin: 0 0 8px;
            font-size: 11px;
            color: #6b7280;
        }
        .section .content {
            border-top: 1px solid #f3f4f6;
            padding-top: 8px;
        }
        .section ul, .section ol {
            margin: 4px 0 6px;
            padding-left: 18px;
        }
        .section li {
            margin-bottom: 3px;
        }
        .section p {
            margin: 4px 0;
        }
        code {
            background: #f3f4f6;
            padding: 1px 4px;
            border-radius: 4px;
            font-size: 11px;
        }
        @media print {
            body { margin: 15mm 14mm; }
        }
    </style>
</head>
<body>
    <div class="doc-header">
        <h1>Handleiding Beheerders (Admins) — StageConnectie</h1>
        <p>Inrichting, Gebruikersbeheer, Stageovereenkomsten &amp; AVG • Versie 2026</p>
    </div>
    ${sectionsHTML}
</body>
</html>`);
        printWin.document.close();
        printWin.focus();
        setTimeout(() => {
            printWin.print();
        }, 250);
    };
})();
