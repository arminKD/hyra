// =======================================================================
// TENANT - HUVUDSKRIPT (script.js)
// =======================================================================


// --- 1. SPRÅKDATA (Översättningar för de fem nordiska länderna) ---
const translations = {
    // Svenska (SE) - Standard
    'SE': {
        'pageTitle': 'Tenant - Hitta ditt nästa boende i Norden',
        
        // --- NYA NYCKLAR FÖR MENY/RUBRIKER ---
        'menuAriaLabel': 'Meny',
        'countrySelectorHeader': 'Land / Språk',
        'menuLogin': 'Logga in',
        'menuRegister': 'Registrera dig',
        'menuPartners': 'Samarbetspartners',
        'menuAbout': 'Om oss',
        'menuNews': 'Nyheter',
        'hotListTitle': '🔥 Hetast just nu: Kommande Boenden',
        
        // --- NYA NYCKLAR FÖR SIDFOT ---
        'footerSectionTenantTitle': 'Tenant',
        'footerSectionSupportTitle': 'Hjälp & Support',
        'footerSectionLandlordTitle': 'För Uthyrare',
        'footerSectionFollowTitle': 'Följ Oss',
        'footerAbout': 'Om oss',
        'footerNews': 'Nyheter & Blogg',
        'footerJobs': 'Lediga Jobb',
        'footerContact': 'Kontakta Oss',
        'footerFAQ': 'Vanliga Frågor (FAQ)',
        'footerTermsFooter': 'Användarvillkor',
        'footerPrivacyFooter': 'Integritetspolicy',
        'footerTrust': 'Trust & Säkerhet',
        'footerDashboard': 'Kontrollpanel',
        'footerPricing': 'Priser & Paket',
        'footerAd': 'Lägg ut Annons',
        'footerCopyright': '© 2025 Tenant | Alla rättigheter reserverade i Norden.',

        // --- EXISTERANDE NYCKLAR ---
        'welcomeTitle': 'Hitta ditt drömboende i',
        'featuredTitle': '✨ Utvalda boenden att hyra',
        'upcomingTitle': '🔜 Fler kommande boenden',
        'searchPlaceholder': 'Stad, Län, Område',
        'searchInputLabel': 'Sökord:',
        'roomsLabel': 'Antal rum:',
        'areaLabel': 'Yta i kvm:',
        'rentLabel': 'Hyra (SEK):',
        'searchBtn': 'Sök nu',
        'countryName': 'Sverige',
        'registerHeader': 'Skapa ditt Tenant-konto',
        'registerSubtitle': 'Bli en del av Nordens ledande plattform för hyresbostäder. Välj din roll för att komma igång.',
        'step1Title': '1. Välj Kontotyp',
        'tenantRoleTitle': 'Hyresgäst',
        'tenantRoleDesc': 'Sök boende, hantera avtal & hyror.',
        'landlordRoleTitle': 'Uthyrare',
        'landlordRoleDesc': 'Publicera annonser & hantera fastigheter.',
        'step2Title': '2. Kontouppgifter',
        'firstNameLabel': 'Förnamn',
        'lastNameLabel': 'Efternamn',
        'emailLabel': 'E-postadress',
        'passwordLabel': 'Lösenord',
        'confirmPasswordLabel': 'Bekräfta Lösenord',
        'termsLabel': 'Jag godkänner Användarvillkoren och Integritetspolicyn.',
        'registerBtn': 'Slutför Registrering',
        'loginLink': 'Har du redan ett konto? Logga in här.'
    },
    // Norska (NO)
    'NO': {
        'pageTitle': 'Tenant - Finn din neste bolig i Norden',
        // --- NYA NYCKLAR FÖR MENY/RUBRIKER ---
        'menuAriaLabel': 'Meny',
        'countrySelectorHeader': 'Land / Språk',
        'menuLogin': 'Logg inn',
        'menuRegister': 'Registrer deg',
        'menuPartners': 'Samarbeidspartnere',
        'menuAbout': 'Om oss',
        'menuNews': 'Nyheter',
        'hotListTitle': '🔥 Hottest akkurat nå: Kommende Boliger',
        // --- NYA NYCKLAR FÖR SIDFOT ---
        'footerSectionTenantTitle': 'Tenant',
        'footerSectionSupportTitle': 'Hjelp & Støtte',
        'footerSectionLandlordTitle': 'For Utleiere',
        'footerSectionFollowTitle': 'Følg Oss',
        'footerAbout': 'Om oss',
        'footerNews': 'Nyheter & Blogg',
        'footerJobs': 'Ledige Stillinger',
        'footerContact': 'Kontakt Oss',
        'footerFAQ': 'Ofte Stilte Spørsmål (FAQ)',
        'footerTermsFooter': 'Bruksvilkår',
        'footerPrivacyFooter': 'Personvernregler',
        'footerTrust': 'Tillit & Sikkerhet',
        'footerDashboard': 'Kontrollpanel',
        'footerPricing': 'Priser & Pakker',
        'footerAd': 'Legg ut Annonse',
        'footerCopyright': '© 2025 Tenant | Alle rettigheter reservert i Norden.',
        // --- EXISTERANDE NYCKLAR ---
        'welcomeTitle': 'Finn din drømmebolig i',
        'featuredTitle': '✨ Utvalgte boliger til leie',
        'upcomingTitle': '🔜 Flere kommende boliger',
        'searchPlaceholder': 'By, Fylke, Område',
        'searchInputLabel': 'Søkeord:',
        'roomsLabel': 'Antall rom:',
        'areaLabel': 'Areal i kvm:',
        'rentLabel': 'Leie (NOK):',
        'searchBtn': 'Søk nå',
        'countryName': 'Norge',
        'registerHeader': 'Opprett din Tenant-konto',
        'registerSubtitle': 'Bli en del av Nordens ledende plattform for leieboliger. Velg din rolle for å komme i gang.',
        'step1Title': '1. Velg Kontotype',
        'tenantRoleTitle': 'Leietaker',
        'tenantRoleDesc': 'Søk bolig, administrer avtaler & leie.',
        'landlordRoleTitle': 'Utleier',
        'landlordRoleDesc': 'Publiser annonser & administrer eiendommer.',
        'step2Title': '2. Kontodetaljer',
        'firstNameLabel': 'Fornavn',
        'lastNameLabel': 'Etternavn',
        'emailLabel': 'E-postadresse',
        'passwordLabel': 'Passord',
        'confirmPasswordLabel': 'Bekreft Passord',
        'termsLabel': 'Jeg godtar Brukervilkårene og Personvernreglene.',
        'registerBtn': 'Fullfør Registrering',
        'loginLink': 'Har du allerede en konto? Logg inn her.'
    },
    // Danska (DK)
    'DK': {
        'pageTitle': 'Tenant - Find din næste bolig i Norden',
        // --- NYA NYCKLAR FÖR MENY/RUBRIKER ---
        'menuAriaLabel': 'Menu',
        'countrySelectorHeader': 'Land / Sprog',
        'menuLogin': 'Log ind',
        'menuRegister': 'Registrer dig',
        'menuPartners': 'Samarbejdspartnere',
        'menuAbout': 'Om os',
        'menuNews': 'Nyheder',
        'hotListTitle': '🔥 Hottest lige nu: Kommende Boliger',
        // --- NYA NYCKLAR FÖR SIDFOT ---
        'footerSectionTenantTitle': 'Tenant',
        'footerSectionSupportTitle': 'Hjælp & Support',
        'footerSectionLandlordTitle': 'For Udlejere',
        'footerSectionFollowTitle': 'Følg Os',
        'footerAbout': 'Om os',
        'footerNews': 'Nyheder & Blog',
        'footerJobs': 'Ledige Stillinger',
        'footerContact': 'Kontakt Os',
        'footerFAQ': 'Ofte Stillede Spørgsmål (FAQ)',
        'footerTermsFooter': 'Brugervilkår',
        'footerPrivacyFooter': 'Privatlivspolitik',
        'footerTrust': 'Tillid & Sikkerhed',
        'footerDashboard': 'Kontrolpanel',
        'footerPricing': 'Priser & Pakker',
        'footerAd': 'Udgiv Annonce',
        'footerCopyright': '© 2025 Tenant | Alle rettigheder forbeholdes i Norden.',
        // --- EXISTERANDE NYCKLAR ---
        'welcomeTitle': 'Find din drømmebolig i',
        'featuredTitle': '✨ Udvalgte boliger til leje',
        'upcomingTitle': '🔜 Flere kommende boliger',
        'searchPlaceholder': 'By, Region, Område',
        'searchInputLabel': 'Søgeord:',
        'roomsLabel': 'Antal værelser:',
        'areaLabel': 'Areal i kvm:',
        'rentLabel': 'Leje (DKK):',
        'searchBtn': 'Søg nu',
        'countryName': 'Danmark',
        'registerHeader': 'Opret din Tenant-konto',
        'registerSubtitle': 'Bliv en del af Nordens førende platform for lejeboliger. Vælg din rolle for at komme i gang.',
        'step1Title': '1. Vælg Kontotype',
        'tenantRoleTitle': 'Lejer',
        'tenantRoleDesc': 'Søg bolig, administrer aftaler & husleje.',
        'landlordRoleTitle': 'Udlejer',
        'landlordRoleDesc': 'Udgiv annoncer & administrer ejendomme.',
        'step2Title': '2. Kontooplysninger',
        'firstNameLabel': 'Fornavn',
        'lastNameLabel': 'Efternavn',
        'emailLabel': 'E-mailadresse',
        'passwordLabel': 'Adgangskode',
        'confirmPasswordLabel': 'Bekræft Adgangskode',
        'termsLabel': 'Jeg accepterer Brugervilkår og Privatlivspolitik.',
        'registerBtn': 'Afslut Registrering',
        'loginLink': 'Har du allerede en konto? Logg ind her.'
    },
    // Finska (FI)
    'FI': {
        'pageTitle': 'Tenant - Etsi seuraava kotisi Pohjoismaissa',
        // --- NYA NYCKLAR FÖR MENY/RUBRIKER ---
        'menuAriaLabel': 'Valikko',
        'countrySelectorHeader': 'Maa / Kieli',
        'menuLogin': 'Kirjaudu sisään',
        'menuRegister': 'Rekisteröidy',
        'menuPartners': 'Yhteistyökumppanit',
        'menuAbout': 'Meistä',
        'menuNews': 'Uutiset',
        'hotListTitle': '🔥 Kuumin juuri nyt: Tulevat Asunnot',
        // --- NYA NYCKLAR FÖR SIDFOT ---
        'footerSectionTenantTitle': 'Tenant',
        'footerSectionSupportTitle': 'Apua & Tuki',
        'footerSectionLandlordTitle': 'Vuokranantajille',
        'footerSectionFollowTitle': 'Seuraa meitä',
        'footerAbout': 'Meistä',
        'footerNews': 'Uutiset & Blogi',
        'footerJobs': 'Avoimet Työpaikat',
        'footerContact': 'Ota yhteyttä',
        'footerFAQ': 'Usein Kysytyt Kysymykset (UKK)',
        'footerTermsFooter': 'Käyttöehdot',
        'footerPrivacyFooter': 'Tietosuojakäytäntö',
        'footerTrust': 'Luottamus & Turvallisuus',
        'footerDashboard': 'Ohjauspaneeli',
        'footerPricing': 'Hinnat & Paketit',
        'footerAd': 'Julkaise Ilmoitus',
        'footerCopyright': '© 2025 Tenant | Kaikki oikeudet pidätetään Pohjoismaissa.',
        // --- EXISTERANDE NYCKLAR ---
        'welcomeTitle': 'Etsi unelmiesi koti',
        'featuredTitle': '✨ Valitut vuokra-asunnot',
        'upcomingTitle': '🔜 Lisää tulevia kohteita',
        'searchPlaceholder': 'Kaupunki, Alue, Postinumero',
        'searchInputLabel': 'Hakusana:',
        'roomsLabel': 'Huoneiden määrä:',
        'areaLabel': 'Pinta-ala m²:',
        'rentLabel': 'Vuokra (EUR):',
        'searchBtn': 'Etsi nyt',
        'countryName': 'Suomi',
        'registerHeader': 'Luo Tenant-tilisi',
        'registerSubtitle': 'Tule osaksi Pohjoismaiden johtavaa vuokra-asuntojen alustaa. Valitse roolisi aloittaaksesi.',
        'step1Title': '1. Valitse tilityyppi',
        'tenantRoleTitle': 'Vuokralainen',
        'tenantRoleDesc': 'Etsi asuntoa, hallinnoi sopimuksia ja vuokria.',
        'landlordRoleTitle': 'Vuokranantaja',
        'landlordRoleDesc': 'Julkaise mainoksia ja hallinnoi kiinteistöjä.',
        'step2Title': '2. Tilitiedot',
        'firstNameLabel': 'Etunimi',
        'lastNameLabel': 'Sukunimi',
        'emailLabel': 'Sähköpostiosoite',
        'passwordLabel': 'Salasana',
        'confirmPasswordLabel': 'Vahvista Salasana',
        'termsLabel': 'Hyväksyn Käyttöehdot ja Tietosuojakäytännön.',
        'registerBtn': 'Viimeistele Rekisteröinti',
        'loginLink': 'Onko sinulla jo tili? Kirjaudu sisään tästä.'
    },
    // Isländska (IS)
    'IS': {
        'pageTitle': 'Tenant - Finndu næsta heimili þitt á Norðurlöndum',
        // --- NYA NYCKLAR FÖR MENY/RUBRIKER ---
        'menuAriaLabel': 'Valmynd',
        'countrySelectorHeader': 'Land / Tungumál',
        'menuLogin': 'Innskráning',
        'menuRegister': 'Nýskráning',
        'menuPartners': 'Samstarfsaðilar',
        'menuAbout': 'Um okkur',
        'menuNews': 'Fréttir',
        'hotListTitle': '🔥 Heitast núna: Væntanlegar Eignir',
        // --- NYA NYCKLAR FÖR SIDFOT ---
        'footerSectionTenantTitle': 'Tenant',
        'footerSectionSupportTitle': 'Hjálp & Stuðningur',
        'footerSectionLandlordTitle': 'Fyrir Leigusala',
        'footerSectionFollowTitle': 'Fylgdu Okkur',
        'footerAbout': 'Um okkur',
        'footerNews': 'Fréttir & Blogg',
        'footerJobs': 'Laus Störf',
        'footerContact': 'Hafa Samband',
        'footerFAQ': 'Algengar Spurningar (AS)',
        'footerTermsFooter': 'Notkunarskilmálar',
        'footerPrivacyFooter': 'Persónuverndarstefna',
        'footerTrust': 'Traust & Öryggi',
        'footerDashboard': 'Stjórnborð',
        'footerPricing': 'Verð & Pakkar',
        'footerAd': 'Setja inn Auglýsingu',
        'footerCopyright': '© 2025 Tenant | Allur réttur áskilinn á Norðurlöndum.',
        // --- EXISTERANDE NYCKLAR ---
        'welcomeTitle': 'Finndu draumaheimilið þitt í',
        'featuredTitle': '✨ Valdar eignir til leigu',
        'upcomingTitle': '🔜 Fleiri væntanlegar eignir',
        'searchPlaceholder': 'Borg, Svæði, Póstnúmer',
        'searchInputLabel': 'Leitarorð:',
        'roomsLabel': 'Fjöldi herbergja:',
        'areaLabel': 'Flatarmál í fm:',
        'rentLabel': 'Leiga (ISK):',
        'searchBtn': 'Leita núna',
        'countryName': 'Ísland',
        'registerHeader': 'Stofnaðu Tenant-aðganginn þinn',
        'registerSubtitle': 'Vertu hluti af leiðandi vettvangi Norðurlanda fyrir leiguhúsnæði. Veldu hlutverk þitt til að byrja.',
        'step1Title': '1. Veldu Aðgangstegund',
        'tenantRoleTitle': 'Leigjandi',
        'tenantRoleDesc': 'Leitaðu að húsnæði, stjórnaðu samningum og leigu.',
        'landlordRoleTitle': 'Leigusali',
        'landlordRoleDesc': 'Birta auglýsingar og stjórna eignum.',
        'step2Title': '2. Aðgangsupplýsingar',
        'firstNameLabel': 'Fornafn',
        'lastNameLabel': 'Eftirnafn',
        'emailLabel': 'Netfang',
        'passwordLabel': 'Lykilorð',
        'confirmPasswordLabel': 'Staðfesta Lykilorð',
        'termsLabel': 'Ég samþykki notkunarskilmála og persónuverndarstefnu.',
        'registerBtn': 'Ljúka Skráningu',
        'loginLink': 'Ertu nú þegar med aðgang? Skráðu þig inn hér.'
    }
};


// --- 2. GLOBAL VARIABEL OCH HJÄLPFUNKTIONER ---
let currentCountry = localStorage.getItem('currentCountry') || 'SE';

function toggleMenu() {
    const sidebarMenu = document.getElementById('sidebarMenu');
    sidebarMenu.classList.toggle('open');
}

function toggleCountryList() {
    const list = document.getElementById('countryList');
    const toggleIcon = document.querySelector('#countryToggle i');
    
    if (list.style.maxHeight && list.style.maxHeight !== '0px') {
        list.style.maxHeight = null;
        if (toggleIcon) {
            toggleIcon.classList.remove('fa-chevron-up');
            toggleIcon.classList.add('fa-chevron-down');
        }
    } else {
        list.style.maxHeight = list.scrollHeight + "px";
        if (toggleIcon) {
            toggleIcon.classList.remove('fa-chevron-down');
            toggleIcon.classList.add('fa-chevron-up');
        }
    }
}

// Funktion för att hantera inloggningsstatus (Simulerad)
function handleAuth(isLoggedIn = false, role = 'tenant') {
    const authSection = document.getElementById('authSection');
    if (!authSection) return;

    if (isLoggedIn) {
        // Dessa dynamiska strängar måste definieras/översättas separat
        const profileLinkText = role === 'landlord' ? 'Min Kontrollpanel' : 'Min Profil'; 
        const profileLinkUrl = role === 'landlord' ? 'landlord_dashboard.html' : 'tenant_profile.html';

        authSection.innerHTML = `
            <a href="${profileLinkUrl}" class="menu-link primary-link">
                <i class="fas fa-user-circle"></i> ${profileLinkText}
            </a>
            <a href="#" class="menu-link secondary-link" onclick="logout()">
                <i class="fas fa-sign-out-alt"></i> Logga ut
            </a>
        `;
    } else {
        // Återställer till standardlänkarna med data-translation-key för att setLanguage ska kunna uppdatera dem
        authSection.innerHTML = `
            <a href="login_selection.html" class="menu-link primary-link" id="loginLink" data-translation-key="menuLogin">
                <i class="fas fa-sign-in-alt"></i> ${translations[currentCountry]['menuLogin'] || 'Logga in'}
            </a>
            <a href="register.html" class="menu-link secondary-link" id="registerLink" data-translation-key="menuRegister">
                <i class="fas fa-user-plus"></i> ${translations[currentCountry]['menuRegister'] || 'Registrera dig'}
            </a>
        `;
    }
}


// --- 3. HUVUDFUNKTION FÖR SPRÅKBYTE ---
function setLanguage(countryCode) {
    const langData = translations[countryCode];
    if (!langData) return;

    document.title = langData['pageTitle'] || document.title;
    
    document.querySelectorAll('[data-translation-key]').forEach(element => {
        const key = element.getAttribute('data-translation-key');
        if (langData[key]) {
            if (element.tagName === 'INPUT' && element.hasAttribute('placeholder')) {
                element.setAttribute('placeholder', langData[key]);
            } else if (element.tagName === 'BUTTON' && element.hasAttribute('aria-label')) { 
                // NYT TILLÄGG: Hantera aria-label i knappar (t.ex. hamburgermenyn)
                element.setAttribute('aria-label', langData[key]);
            } else if (element.tagName === 'LABEL' && element.classList.contains('checkbox-label')) {
                 // Särskild hantering för checkbox-etiketter med inbäddade länkar
                let text = langData['termsLabel'];
                
                // Vi använder de översatta strängarna för att dynamiskt hitta och ersätta länktexterna
                const linkText1 = langData['footerTermsFooter'] || 'Användarvillkor';
                const linkText2 = langData['footerPrivacyFooter'] || 'Integritetspolicyn';

                text = text.replace(linkText1, `<a href="#" style="color: var(--color-primary-dark); text-decoration: underline;">${linkText1}</a>`);
                text = text.replace(linkText2, `<a href="#" style="color: var(--color-primary-dark); text-decoration: underline;">${linkText2}</a>`);
                
                element.innerHTML = text;

            }
            else {
                // Generell hantering för all annan text (H1, P, A, H4, etc.)
                element.textContent = langData[key];
            }
        }
    });

    const currentCountryName = document.getElementById('currentCountryName');
    if (currentCountryName) {
        currentCountryName.textContent = langData['countryName'];
    }

    localStorage.setItem('currentCountry', countryCode);
    currentCountry = countryCode;
    
    document.querySelectorAll('#countryList li').forEach(li => {
        li.classList.remove('active');
        if (li.getAttribute('data-country') === countryCode) {
            li.classList.add('active');
        }
    });
}


// --- 4. INITIERING AV SIDAN OCH HÄNDELSELYSSNARE ---
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('hamburgerBtn').addEventListener('click', toggleMenu);

    const countryToggle = document.getElementById('countryToggle');
    if (countryToggle) {
        countryToggle.addEventListener('click', toggleCountryList);
    }

    const countryList = document.getElementById('countryList');
    if (countryList) {
        countryList.querySelectorAll('li').forEach(countryItem => {
            countryItem.addEventListener('click', function() {
                const countryCode = this.getAttribute('data-country');
                setLanguage(countryCode);
                toggleCountryList(); 
            });
        });
    }

    // Initiera autentiseringsstatus (Simulerad) - Körs först
    handleAuth(false); 

    // Ladda språket baserat på sparat värde (eller 'SE') - Körs sist för att översätta
    setLanguage(currentCountry);
});

function logout() {
    handleAuth(false);
    alert('Du är nu utloggad!');
    window.location.href = 'index.html'; 
}