const MILLENNIUM_IS_CLIENT_MODULE=!1,pluginName="hubcap-add";function InitializePlugins(){var e,n;let t;(e=window.PLUGIN_LIST||(window.PLUGIN_LIST={}))[pluginName]||(e[pluginName]={}),(n=window.MILLENNIUM_PLUGIN_SETTINGS_STORE||(window.MILLENNIUM_PLUGIN_SETTINGS_STORE={}))[pluginName]||(n[pluginName]={}),window.MILLENNIUM_SIDEBAR_NAVIGATION_PANELS||(window.MILLENNIUM_SIDEBAR_NAVIGATION_PANELS={}),function(e){e[e.CallServerMethod=0]="CallServerMethod"}(t||(t={}));let o=window.MILLENNIUM_PLUGIN_SETTINGS_STORE[pluginName],a=`Millennium.Internal.IPC.[${pluginName}]`;const r={DropDown:["string","number","boolean"],NumberTextInput:["number"],StringTextInput:["string"],FloatTextInput:["number"],CheckBox:["boolean"],NumberSlider:["number"],FloatSlider:["number"]};o.ignoreProxyFlag=!1;const i=e=>new Proxy(e,{set(e,n,t){if(!(n in e))throw new TypeError(`Property ${String(n)} does not exist on plugin settings`);const i=r[e[n].type],l=e[n]?.range;if(i.includes("number")&&"number"==typeof t&&(l&&(t=function(e,n,t){return Math.max(n,Math.min(t,e))}(t,l[0],l[1])),t||(t=0)),!i.includes(typeof t))throw new TypeError(`Expected ${i.join(" or ")}, got ${typeof t}`);return e[n].value=t,((e,n)=>{o.ignoreProxyFlag||SteamClient.BrowserView.PostMessageToParent(a,JSON.stringify({name:e,value:n}))})(String(n),t),!0},get:(e,n)=>"__raw_get_internals__"===n?e:n in e?e[n].value:void 0});o.DefinePluginSetting=i,o.settingsStore=i({})}InitializePlugins();const __call_server_method__=(e,n)=>Millennium.callServerMethod(pluginName,e,n);function __wrapped_callable__(e){return e.startsWith("webkit:")?MILLENNIUM_API.callable((e,n)=>MILLENNIUM_API.__INTERNAL_CALL_WEBKIT_METHOD__(pluginName,e,n),e.replace(/^webkit:/,"")):MILLENNIUM_API.callable(__call_server_method__,e)}let PluginEntryPointMain=function(){return function(exports,MILLENNIUM){"use strict";
const addGame=__wrapped_callable__("AddGame");
const deleteGame=__wrapped_callable__("DeleteGame");
const addDlc=__wrapped_callable__("AddDlc");
const deleteDlc=__wrapped_callable__("DeleteDlc");
const checkLua=__wrapped_callable__("CheckLua");
const BUTTON_ID="hubcap-add-button";
const DLC_BUTTON_ID="hubcap-dlc-button";

const ICON_ADD="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'><path fill='%23a4d007' d='M7 1h2v6h6v2H9v6H7V9H1V7h6z'/></svg>";
const ICON_REMOVE="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'><path fill='%23c94a4a' d='M1 7h14v2H1z'/></svg>";

const STRINGS={
  english:{add:"Add to my library",remove:"Remove from my library",adding:"Adding...",removing:"Removing...",added:"Added",removed:"Removed",errKey:"Invalid Hubcap key",errQuota:"Daily quota reached",errUnavailable:"Game not available yet",errConfig:"Run hubcaptools once",errNoKey:"Add your key in the settings",errCorrupt:"Corrupted download, try again",errGeneric:"Something went wrong",drmTitle:"Extra protection",drmBody:"This game uses extra protection ({drm}). You will need to download the crack separately and apply it after installing.",continue:"Continue",cancel:"Cancel",dlc:"Unlock the DLC",dlcRemove:"Remove the DLC",dlcAdding:"Unlocking DLC...",dlcRemoving:"Removing DLC...",dlcAdded:"DLC unlocked",dlcRemoved:"DLC removed",dlcNone:"This game has no DLC"},
  french:{add:"Ajouter à ma bibliothèque",remove:"Retirer de ma bibliothèque",adding:"Ajout...",removing:"Retrait...",added:"Ajouté",removed:"Retiré",errKey:"Clé Hubcap invalide",errQuota:"Quota du jour atteint",errUnavailable:"Jeu pas encore disponible",errConfig:"Lance hubcaptools une fois",errNoKey:"Ajoute ta clé dans les réglages",errCorrupt:"Téléchargement corrompu, réessaie",errGeneric:"Une erreur est survenue",drmTitle:"Protection supplémentaire",drmBody:"Ce jeu utilise une protection supplémentaire ({drm}). Vous devrez télécharger le crack séparément et l'appliquer après l'installation.",continue:"Continuer",cancel:"Annuler",dlc:"Débloquer les DLC",dlcRemove:"Retirer les DLC",dlcAdding:"Déblocage des DLC...",dlcRemoving:"Retrait des DLC...",dlcAdded:"DLC débloqués",dlcRemoved:"DLC retirés",dlcNone:"Ce jeu n'a pas de DLC"},
  german:{add:"Zu meiner Bibliothek hinzufügen",remove:"Aus meiner Bibliothek entfernen",adding:"Wird hinzugefügt...",removing:"Wird entfernt...",added:"Hinzugefügt",removed:"Entfernt",errKey:"Ungültiger Hubcap-Schlüssel",errQuota:"Tageslimit erreicht",errUnavailable:"Spiel noch nicht verfügbar",errConfig:"hubcaptools einmal starten",errNoKey:"Schlüssel in den Einstellungen eintragen",errCorrupt:"Beschädigter Download, erneut versuchen",errGeneric:"Ein Fehler ist aufgetreten",drmTitle:"Zusätzlicher Schutz",drmBody:"Dieses Spiel nutzt zusätzlichen Schutz ({drm}). Du musst den Crack separat herunterladen und nach der Installation anwenden.",continue:"Weiter",cancel:"Abbrechen",dlc:"DLC freischalten",dlcRemove:"DLC entfernen",dlcAdding:"DLC wird freigeschaltet...",dlcRemoving:"DLC wird entfernt...",dlcAdded:"DLC freigeschaltet",dlcRemoved:"DLC entfernt",dlcNone:"Dieses Spiel hat keine DLC"},
  spanish:{add:"Añadir a mi biblioteca",remove:"Quitar de mi biblioteca",adding:"Añadiendo...",removing:"Quitando...",added:"Añadido",removed:"Quitado",errKey:"Clave de Hubcap no válida",errQuota:"Cuota diaria agotada",errUnavailable:"Juego aún no disponible",errConfig:"Ejecuta hubcaptools una vez",errNoKey:"Añade tu clave en los ajustes",errCorrupt:"Descarga corrupta, reintenta",errGeneric:"Se ha producido un error",drmTitle:"Protección adicional",drmBody:"Este juego usa protección adicional ({drm}). Tendrás que descargar el crack por separado y aplicarlo tras la instalación.",continue:"Continuar",cancel:"Cancelar",dlc:"Desbloquear los DLC",dlcRemove:"Quitar los DLC",dlcAdding:"Desbloqueando DLC...",dlcRemoving:"Quitando DLC...",dlcAdded:"DLC desbloqueados",dlcRemoved:"DLC quitados",dlcNone:"Este juego no tiene DLC"},
  latam:{add:"Añadir a mi biblioteca",remove:"Quitar de mi biblioteca",adding:"Añadiendo...",removing:"Quitando...",added:"Añadido",removed:"Quitado",errKey:"Clave de Hubcap no válida",errQuota:"Cuota diaria agotada",errUnavailable:"Juego aún no disponible",errConfig:"Ejecuta hubcaptools una vez",errNoKey:"Añade tu clave en los ajustes",errCorrupt:"Descarga corrupta, reintenta",errGeneric:"Se produjo un error",drmTitle:"Protección adicional",drmBody:"Este juego usa protección adicional ({drm}). Tendrás que descargar el crack por separado y aplicarlo tras la instalación.",continue:"Continuar",cancel:"Cancelar",dlc:"Desbloquear los DLC",dlcRemove:"Quitar los DLC",dlcAdding:"Desbloqueando DLC...",dlcRemoving:"Quitando DLC...",dlcAdded:"DLC desbloqueados",dlcRemoved:"DLC quitados",dlcNone:"Este juego no tiene DLC"},
  italian:{add:"Aggiungi alla mia libreria",remove:"Rimuovi dalla mia libreria",adding:"Aggiunta...",removing:"Rimozione...",added:"Aggiunto",removed:"Rimosso",errKey:"Chiave Hubcap non valida",errQuota:"Quota giornaliera esaurita",errUnavailable:"Gioco non ancora disponibile",errConfig:"Avvia hubcaptools una volta",errNoKey:"Aggiungi la chiave nelle impostazioni",errCorrupt:"Download corrotto, riprova",errGeneric:"Si è verificato un errore",drmTitle:"Protezione aggiuntiva",drmBody:"Questo gioco usa una protezione aggiuntiva ({drm}). Dovrai scaricare il crack separatamente e applicarlo dopo l'installazione.",continue:"Continua",cancel:"Annulla",dlc:"Sblocca i DLC",dlcRemove:"Rimuovi i DLC",dlcAdding:"Sblocco dei DLC...",dlcRemoving:"Rimozione dei DLC...",dlcAdded:"DLC sbloccati",dlcRemoved:"DLC rimossi",dlcNone:"Questo gioco non ha DLC"},
  portuguese:{add:"Adicionar à minha biblioteca",remove:"Remover da minha biblioteca",adding:"A adicionar...",removing:"A remover...",added:"Adicionado",removed:"Removido",errKey:"Chave Hubcap inválida",errQuota:"Quota diária atingida",errUnavailable:"Jogo ainda não disponível",errConfig:"Executa o hubcaptools uma vez",errNoKey:"Adiciona a tua chave nas definições",errCorrupt:"Download corrompido, tenta de novo",errGeneric:"Ocorreu um erro",drmTitle:"Proteção adicional",drmBody:"Este jogo usa proteção adicional ({drm}). Terás de descarregar o crack à parte e aplicá-lo após a instalação.",continue:"Continuar",cancel:"Cancelar",dlc:"Desbloquear os DLC",dlcRemove:"Remover os DLC",dlcAdding:"A desbloquear DLC...",dlcRemoving:"A remover DLC...",dlcAdded:"DLC desbloqueados",dlcRemoved:"DLC removidos",dlcNone:"Este jogo não tem DLC"},
  brazilian:{add:"Adicionar à minha biblioteca",remove:"Remover da minha biblioteca",adding:"Adicionando...",removing:"Removendo...",added:"Adicionado",removed:"Removido",errKey:"Chave Hubcap inválida",errQuota:"Cota diária atingida",errUnavailable:"Jogo ainda não disponível",errConfig:"Execute o hubcaptools uma vez",errNoKey:"Adicione sua chave nas configurações",errCorrupt:"Download corrompido, tente de novo",errGeneric:"Ocorreu um erro",drmTitle:"Proteção adicional",drmBody:"Este jogo usa proteção adicional ({drm}). Você precisará baixar o crack separadamente e aplicá-lo após a instalação.",continue:"Continuar",cancel:"Cancelar",dlc:"Desbloquear os DLC",dlcRemove:"Remover os DLC",dlcAdding:"Desbloqueando DLC...",dlcRemoving:"Removendo DLC...",dlcAdded:"DLC desbloqueados",dlcRemoved:"DLC removidos",dlcNone:"Este jogo não tem DLC"},
  russian:{add:"Добавить в библиотеку",remove:"Удалить из библиотеки",adding:"Добавление...",removing:"Удаление...",added:"Добавлено",removed:"Удалено",errKey:"Неверный ключ Hubcap",errQuota:"Дневной лимит исчерпан",errUnavailable:"Игра пока недоступна",errConfig:"Запустите hubcaptools один раз",errNoKey:"Укажите ключ в настройках",errCorrupt:"Повреждённая загрузка, повторите",errGeneric:"Произошла ошибка",drmTitle:"Дополнительная защита",drmBody:"Игра использует дополнительную защиту ({drm}). Понадобится отдельно скачать кряк и применить его после установки.",continue:"Продолжить",cancel:"Отмена",dlc:"Разблокировать DLC",dlcRemove:"Удалить DLC",dlcAdding:"Разблокировка DLC...",dlcRemoving:"Удаление DLC...",dlcAdded:"DLC разблокированы",dlcRemoved:"DLC удалены",dlcNone:"У этой игры нет DLC"},
  polish:{add:"Dodaj do biblioteki",remove:"Usuń z biblioteki",adding:"Dodawanie...",removing:"Usuwanie...",added:"Dodano",removed:"Usunięto",errKey:"Nieprawidłowy klucz Hubcap",errQuota:"Dzienny limit wykorzystany",errUnavailable:"Gra jeszcze niedostępna",errConfig:"Uruchom hubcaptools raz",errNoKey:"Dodaj klucz w ustawieniach",errCorrupt:"Uszkodzone pobieranie, spróbuj ponownie",errGeneric:"Wystąpił błąd",drmTitle:"Dodatkowa ochrona",drmBody:"Ta gra używa dodatkowej ochrony ({drm}). Musisz osobno pobrać crack i zastosować go po instalacji.",continue:"Kontynuuj",cancel:"Anuluj",dlc:"Odblokuj DLC",dlcRemove:"Usuń DLC",dlcAdding:"Odblokowywanie DLC...",dlcRemoving:"Usuwanie DLC...",dlcAdded:"DLC odblokowane",dlcRemoved:"DLC usunięte",dlcNone:"Ta gra nie ma DLC"},
  dutch:{add:"Toevoegen aan mijn bibliotheek",remove:"Verwijderen uit mijn bibliotheek",adding:"Toevoegen...",removing:"Verwijderen...",added:"Toegevoegd",removed:"Verwijderd",errKey:"Ongeldige Hubcap-sleutel",errQuota:"Daglimiet bereikt",errUnavailable:"Spel nog niet beschikbaar",errConfig:"Start hubcaptools één keer",errNoKey:"Voeg je sleutel toe in de instellingen",errCorrupt:"Beschadigde download, probeer opnieuw",errGeneric:"Er is een fout opgetreden",drmTitle:"Extra beveiliging",drmBody:"Dit spel gebruikt extra beveiliging ({drm}). Je moet de crack apart downloaden en na de installatie toepassen.",continue:"Doorgaan",cancel:"Annuleren",dlc:"DLC vrijspelen",dlcRemove:"DLC verwijderen",dlcAdding:"DLC vrijspelen...",dlcRemoving:"DLC verwijderen...",dlcAdded:"DLC vrijgespeeld",dlcRemoved:"DLC verwijderd",dlcNone:"Dit spel heeft geen DLC"},
  danish:{add:"Føj til mit bibliotek",remove:"Fjern fra mit bibliotek",adding:"Tilføjer...",removing:"Fjerner...",added:"Tilføjet",removed:"Fjernet",errKey:"Ugyldig Hubcap-nøgle",errQuota:"Daglig kvote nået",errUnavailable:"Spillet er ikke tilgængeligt endnu",errConfig:"Kør hubcaptools én gang",errNoKey:"Tilføj din nøgle i indstillingerne",errCorrupt:"Beskeden download, prøv igen",errGeneric:"Der opstod en fejl",drmTitle:"Ekstra beskyttelse",drmBody:"Dette spil bruger ekstra beskyttelse ({drm}). Du skal downloade cracket separat og anvende det efter installationen.",continue:"Fortsæt",cancel:"Annuller",dlc:"Lås DLC op",dlcRemove:"Fjern DLC",dlcAdding:"Låser DLC op...",dlcRemoving:"Fjerner DLC...",dlcAdded:"DLC låst op",dlcRemoved:"DLC fjernet",dlcNone:"Dette spil har ingen DLC"},
  swedish:{add:"Lägg till i mitt bibliotek",remove:"Ta bort från mitt bibliotek",adding:"Lägger till...",removing:"Tar bort...",added:"Tillagt",removed:"Borttaget",errKey:"Ogiltig Hubcap-nyckel",errQuota:"Daglig kvot nådd",errUnavailable:"Spelet är inte tillgängligt än",errConfig:"Kör hubcaptools en gång",errNoKey:"Lägg till din nyckel i inställningarna",errCorrupt:"Trasig nedladdning, försök igen",errGeneric:"Ett fel uppstod",drmTitle:"Extra skydd",drmBody:"Det här spelet använder extra skydd ({drm}). Du måste ladda ner cracket separat och applicera det efter installationen.",continue:"Fortsätt",cancel:"Avbryt",dlc:"Lås upp DLC",dlcRemove:"Ta bort DLC",dlcAdding:"Låser upp DLC...",dlcRemoving:"Tar bort DLC...",dlcAdded:"DLC upplåst",dlcRemoved:"DLC borttaget",dlcNone:"Det här spelet har ingen DLC"},
  norwegian:{add:"Legg til i biblioteket",remove:"Fjern fra biblioteket",adding:"Legger til...",removing:"Fjerner...",added:"Lagt til",removed:"Fjernet",errKey:"Ugyldig Hubcap-nøkkel",errQuota:"Daglig kvote nådd",errUnavailable:"Spillet er ikke tilgjengelig ennå",errConfig:"Kjør hubcaptools én gang",errNoKey:"Legg inn nøkkelen i innstillingene",errCorrupt:"Ødelagt nedlasting, prøv igjen",errGeneric:"Det oppstod en feil",drmTitle:"Ekstra beskyttelse",drmBody:"Dette spillet bruker ekstra beskyttelse ({drm}). Du må laste ned cracken separat og bruke den etter installasjonen.",continue:"Fortsett",cancel:"Avbryt",dlc:"Lås opp DLC",dlcRemove:"Fjern DLC",dlcAdding:"Låser opp DLC...",dlcRemoving:"Fjerner DLC...",dlcAdded:"DLC låst opp",dlcRemoved:"DLC fjernet",dlcNone:"Dette spillet har ingen DLC"},
  finnish:{add:"Lisää kirjastooni",remove:"Poista kirjastostani",adding:"Lisätään...",removing:"Poistetaan...",added:"Lisätty",removed:"Poistettu",errKey:"Virheellinen Hubcap-avain",errQuota:"Päiväkiintiö täynnä",errUnavailable:"Peli ei ole vielä saatavilla",errConfig:"Käynnistä hubcaptools kerran",errNoKey:"Lisää avain asetuksiin",errCorrupt:"Vioittunut lataus, yritä uudelleen",errGeneric:"Tapahtui virhe",drmTitle:"Lisäsuojaus",drmBody:"Tämä peli käyttää lisäsuojausta ({drm}). Sinun on ladattava crack erikseen ja käytettävä sitä asennuksen jälkeen.",continue:"Jatka",cancel:"Peruuta",dlc:"Avaa DLC",dlcRemove:"Poista DLC",dlcAdding:"Avataan DLC...",dlcRemoving:"Poistetaan DLC...",dlcAdded:"DLC avattu",dlcRemoved:"DLC poistettu",dlcNone:"Tässä pelissä ei ole DLC:tä"},
  czech:{add:"Přidat do mé knihovny",remove:"Odebrat z mé knihovny",adding:"Přidávání...",removing:"Odebírání...",added:"Přidáno",removed:"Odebráno",errKey:"Neplatný klíč Hubcap",errQuota:"Denní limit vyčerpán",errUnavailable:"Hra zatím není dostupná",errConfig:"Spusťte hubcaptools jednou",errNoKey:"Přidejte klíč v nastavení",errCorrupt:"Poškozené stahování, zkuste to znovu",errGeneric:"Došlo k chybě",drmTitle:"Dodatečná ochrana",drmBody:"Tato hra používá dodatečnou ochranu ({drm}). Crack bude nutné stáhnout zvlášť a použít po instalaci.",continue:"Pokračovat",cancel:"Zrušit",dlc:"Odemknout DLC",dlcRemove:"Odebrat DLC",dlcAdding:"Odemýkání DLC...",dlcRemoving:"Odebírání DLC...",dlcAdded:"DLC odemčeno",dlcRemoved:"DLC odebráno",dlcNone:"Tato hra nemá DLC"},
  hungarian:{add:"Hozzáadás a könyvtáramhoz",remove:"Eltávolítás a könyvtáramból",adding:"Hozzáadás...",removing:"Eltávolítás...",added:"Hozzáadva",removed:"Eltávolítva",errKey:"Érvénytelen Hubcap-kulcs",errQuota:"A napi keret elfogyott",errUnavailable:"A játék még nem elérhető",errConfig:"Futtasd a hubcaptools-t egyszer",errNoKey:"Add meg a kulcsot a beállításokban",errCorrupt:"Sérült letöltés, próbáld újra",errGeneric:"Hiba történt",drmTitle:"További védelem",drmBody:"Ez a játék további védelmet használ ({drm}). A cracket külön kell letöltened és telepítés után alkalmaznod.",continue:"Folytatás",cancel:"Mégse",dlc:"DLC feloldása",dlcRemove:"DLC eltávolítása",dlcAdding:"DLC feloldása...",dlcRemoving:"DLC eltávolítása...",dlcAdded:"DLC feloldva",dlcRemoved:"DLC eltávolítva",dlcNone:"Ennek a játéknak nincs DLC-je"},
  romanian:{add:"Adaugă în biblioteca mea",remove:"Elimină din biblioteca mea",adding:"Se adaugă...",removing:"Se elimină...",added:"Adăugat",removed:"Eliminat",errKey:"Cheie Hubcap invalidă",errQuota:"Limita zilnică atinsă",errUnavailable:"Jocul nu este încă disponibil",errConfig:"Rulează hubcaptools o dată",errNoKey:"Adaugă cheia în setări",errCorrupt:"Descărcare coruptă, încearcă din nou",errGeneric:"A apărut o eroare",drmTitle:"Protecție suplimentară",drmBody:"Acest joc folosește protecție suplimentară ({drm}). Va trebui să descarci crack-ul separat și să îl aplici după instalare.",continue:"Continuă",cancel:"Anulează",dlc:"Deblochează DLC-urile",dlcRemove:"Elimină DLC-urile",dlcAdding:"Se deblochează DLC-urile...",dlcRemoving:"Se elimină DLC-urile...",dlcAdded:"DLC-uri deblocate",dlcRemoved:"DLC-uri eliminate",dlcNone:"Acest joc nu are DLC"},
  bulgarian:{add:"Добави в библиотеката ми",remove:"Премахни от библиотеката ми",adding:"Добавяне...",removing:"Премахване...",added:"Добавено",removed:"Премахнато",errKey:"Невалиден ключ Hubcap",errQuota:"Дневният лимит е изчерпан",errUnavailable:"Играта още не е налична",errConfig:"Стартирай hubcaptools веднъж",errNoKey:"Добави ключ в настройките",errCorrupt:"Повредено изтегляне, опитай отново",errGeneric:"Възникна грешка",drmTitle:"Допълнителна защита",drmBody:"Тази игра използва допълнителна защита ({drm}). Ще трябва да изтеглиш крака отделно и да го приложиш след инсталацията.",continue:"Продължи",cancel:"Отказ",dlc:"Отключи DLC",dlcRemove:"Премахни DLC",dlcAdding:"Отключване на DLC...",dlcRemoving:"Премахване на DLC...",dlcAdded:"DLC отключени",dlcRemoved:"DLC премахнати",dlcNone:"Тази игра няма DLC"},
  greek:{add:"Προσθήκη στη βιβλιοθήκη μου",remove:"Αφαίρεση από τη βιβλιοθήκη μου",adding:"Προσθήκη...",removing:"Αφαίρεση...",added:"Προστέθηκε",removed:"Αφαιρέθηκε",errKey:"Μη έγκυρο κλειδί Hubcap",errQuota:"Το ημερήσιο όριο εξαντλήθηκε",errUnavailable:"Το παιχνίδι δεν είναι ακόμη διαθέσιμο",errConfig:"Εκτέλεσε το hubcaptools μία φορά",errNoKey:"Πρόσθεσε το κλειδί στις ρυθμίσεις",errCorrupt:"Κατεστραμμένη λήψη, δοκίμασε ξανά",errGeneric:"Παρουσιάστηκε σφάλμα",drmTitle:"Πρόσθετη προστασία",drmBody:"Αυτό το παιχνίδι χρησιμοποιεί πρόσθετη προστασία ({drm}). Θα χρειαστεί να κατεβάσεις το crack ξεχωριστά και να το εφαρμόσεις μετά την εγκατάσταση.",continue:"Συνέχεια",cancel:"Άκυρο",dlc:"Ξεκλείδωμα DLC",dlcRemove:"Αφαίρεση DLC",dlcAdding:"Ξεκλείδωμα DLC...",dlcRemoving:"Αφαίρεση DLC...",dlcAdded:"DLC ξεκλειδώθηκαν",dlcRemoved:"DLC αφαιρέθηκαν",dlcNone:"Αυτό το παιχνίδι δεν έχει DLC"},
  turkish:{add:"Kitaplığıma ekle",remove:"Kitaplığımdan kaldır",adding:"Ekleniyor...",removing:"Kaldırılıyor...",added:"Eklendi",removed:"Kaldırıldı",errKey:"Geçersiz Hubcap anahtarı",errQuota:"Günlük kota doldu",errUnavailable:"Oyun henüz mevcut değil",errConfig:"hubcaptools'u bir kez çalıştır",errNoKey:"Anahtarını ayarlara ekle",errCorrupt:"Bozuk indirme, tekrar dene",errGeneric:"Bir hata oluştu",drmTitle:"Ek koruma",drmBody:"Bu oyun ek koruma kullanıyor ({drm}). Crack'i ayrı indirip kurulumdan sonra uygulaman gerekecek.",continue:"Devam",cancel:"İptal",dlc:"DLC'leri aç",dlcRemove:"DLC'leri kaldır",dlcAdding:"DLC'ler açılıyor...",dlcRemoving:"DLC'ler kaldırılıyor...",dlcAdded:"DLC'ler açıldı",dlcRemoved:"DLC'ler kaldırıldı",dlcNone:"Bu oyunun DLC'si yok"},
  ukrainian:{add:"Додати до бібліотеки",remove:"Видалити з бібліотеки",adding:"Додавання...",removing:"Видалення...",added:"Додано",removed:"Видалено",errKey:"Недійсний ключ Hubcap",errQuota:"Денний ліміт вичерпано",errUnavailable:"Гра ще недоступна",errConfig:"Запустіть hubcaptools один раз",errNoKey:"Додайте ключ у налаштуваннях",errCorrupt:"Пошкоджене завантаження, спробуйте ще раз",errGeneric:"Сталася помилка",drmTitle:"Додатковий захист",drmBody:"Гра використовує додатковий захист ({drm}). Потрібно окремо завантажити кряк і застосувати його після встановлення.",continue:"Продовжити",cancel:"Скасувати",dlc:"Розблокувати DLC",dlcRemove:"Видалити DLC",dlcAdding:"Розблокування DLC...",dlcRemoving:"Видалення DLC...",dlcAdded:"DLC розблоковано",dlcRemoved:"DLC видалено",dlcNone:"У цієї гри немає DLC"},
  japanese:{add:"ライブラリに追加",remove:"ライブラリから削除",adding:"追加中...",removing:"削除中...",added:"追加しました",removed:"削除しました",errKey:"Hubcap キーが無効です",errQuota:"本日の上限に達しました",errUnavailable:"まだ入手できません",errConfig:"hubcaptools を一度起動してください",errNoKey:"設定でキーを登録してください",errCorrupt:"ダウンロードが壊れています。再試行してください",errGeneric:"エラーが発生しました",drmTitle:"追加の保護",drmBody:"このゲームは追加の保護 ({drm}) を使用しています。クラックを別途ダウンロードし、インストール後に適用する必要があります。",continue:"続行",cancel:"キャンセル",dlc:"DLC を解放",dlcRemove:"DLC を削除",dlcAdding:"DLC を解放中...",dlcRemoving:"DLC を削除中...",dlcAdded:"DLC を解放しました",dlcRemoved:"DLC を削除しました",dlcNone:"このゲームに DLC はありません"},
  koreana:{add:"라이브러리에 추가",remove:"라이브러리에서 제거",adding:"추가 중...",removing:"제거 중...",added:"추가됨",removed:"제거됨",errKey:"Hubcap 키가 유효하지 않습니다",errQuota:"일일 할당량 초과",errUnavailable:"아직 이용할 수 없는 게임입니다",errConfig:"hubcaptools를 한 번 실행하세요",errNoKey:"설정에서 키를 추가하세요",errCorrupt:"다운로드가 손상되었습니다. 다시 시도하세요",errGeneric:"오류가 발생했습니다",drmTitle:"추가 보호",drmBody:"이 게임은 추가 보호({drm})를 사용합니다. 크랙을 따로 내려받아 설치 후 적용해야 합니다.",continue:"계속",cancel:"취소",dlc:"DLC 잠금 해제",dlcRemove:"DLC 제거",dlcAdding:"DLC 잠금 해제 중...",dlcRemoving:"DLC 제거 중...",dlcAdded:"DLC 잠금 해제됨",dlcRemoved:"DLC 제거됨",dlcNone:"이 게임에는 DLC가 없습니다"},
  schinese:{add:"添加到库",remove:"从库中移除",adding:"添加中...",removing:"移除中...",added:"已添加",removed:"已移除",errKey:"Hubcap 密钥无效",errQuota:"今日配额已用完",errUnavailable:"该游戏尚不可用",errConfig:"请先运行一次 hubcaptools",errNoKey:"请在设置中添加密钥",errCorrupt:"下载已损坏，请重试",errGeneric:"发生错误",drmTitle:"额外保护",drmBody:"该游戏使用额外保护（{drm}）。你需要单独下载破解并在安装后应用。",continue:"继续",cancel:"取消",dlc:"解锁 DLC",dlcRemove:"移除 DLC",dlcAdding:"正在解锁 DLC...",dlcRemoving:"正在移除 DLC...",dlcAdded:"DLC 已解锁",dlcRemoved:"DLC 已移除",dlcNone:"该游戏没有 DLC"},
  tchinese:{add:"新增至收藏庫",remove:"從收藏庫移除",adding:"新增中...",removing:"移除中...",added:"已新增",removed:"已移除",errKey:"Hubcap 金鑰無效",errQuota:"今日配額已用完",errUnavailable:"此遊戲尚無法取得",errConfig:"請先執行一次 hubcaptools",errNoKey:"請在設定中新增金鑰",errCorrupt:"下載已損毀，請重試",errGeneric:"發生錯誤",drmTitle:"額外保護",drmBody:"此遊戲使用額外保護（{drm}）。你需要另外下載破解並在安裝後套用。",continue:"繼續",cancel:"取消",dlc:"解鎖 DLC",dlcRemove:"移除 DLC",dlcAdding:"正在解鎖 DLC...",dlcRemoving:"正在移除 DLC...",dlcAdded:"DLC 已解鎖",dlcRemoved:"DLC 已移除",dlcNone:"此遊戲沒有 DLC"},
  thai:{add:"เพิ่มในคลังของฉัน",remove:"ลบออกจากคลังของฉัน",adding:"กำลังเพิ่ม...",removing:"กำลังลบ...",added:"เพิ่มแล้ว",removed:"ลบแล้ว",errKey:"คีย์ Hubcap ไม่ถูกต้อง",errQuota:"โควตารายวันหมดแล้ว",errUnavailable:"เกมยังไม่พร้อมใช้งาน",errConfig:"รัน hubcaptools หนึ่งครั้ง",errNoKey:"เพิ่มคีย์ในการตั้งค่า",errCorrupt:"ดาวน์โหลดเสียหาย ลองอีกครั้ง",errGeneric:"เกิดข้อผิดพลาด",drmTitle:"การป้องกันเพิ่มเติม",drmBody:"เกมนี้ใช้การป้องกันเพิ่มเติม ({drm}) คุณต้องดาวน์โหลดแครกแยกและใช้หลังติดตั้ง",continue:"ดำเนินการต่อ",cancel:"ยกเลิก",dlc:"ปลดล็อก DLC",dlcRemove:"ลบ DLC",dlcAdding:"กำลังปลดล็อก DLC...",dlcRemoving:"กำลังลบ DLC...",dlcAdded:"ปลดล็อก DLC แล้ว",dlcRemoved:"ลบ DLC แล้ว",dlcNone:"เกมนี้ไม่มี DLC"},
  vietnamese:{add:"Thêm vào thư viện",remove:"Xóa khỏi thư viện",adding:"Đang thêm...",removing:"Đang xóa...",added:"Đã thêm",removed:"Đã xóa",errKey:"Khóa Hubcap không hợp lệ",errQuota:"Đã hết hạn mức trong ngày",errUnavailable:"Trò chơi chưa khả dụng",errConfig:"Chạy hubcaptools một lần",errNoKey:"Thêm khóa trong phần cài đặt",errCorrupt:"Tải xuống bị lỗi, thử lại",errGeneric:"Đã xảy ra lỗi",drmTitle:"Bảo vệ bổ sung",drmBody:"Trò chơi này dùng bảo vệ bổ sung ({drm}). Bạn sẽ cần tải bản crack riêng và áp dụng sau khi cài đặt.",continue:"Tiếp tục",cancel:"Hủy",dlc:"Mở khóa DLC",dlcRemove:"Xóa DLC",dlcAdding:"Đang mở khóa DLC...",dlcRemoving:"Đang xóa DLC...",dlcAdded:"Đã mở khóa DLC",dlcRemoved:"Đã xóa DLC",dlcNone:"Trò chơi này không có DLC"},
  indonesian:{add:"Tambahkan ke pustaka saya",remove:"Hapus dari pustaka saya",adding:"Menambahkan...",removing:"Menghapus...",added:"Ditambahkan",removed:"Dihapus",errKey:"Kunci Hubcap tidak valid",errQuota:"Kuota harian habis",errUnavailable:"Game belum tersedia",errConfig:"Jalankan hubcaptools sekali",errNoKey:"Tambahkan kunci di pengaturan",errCorrupt:"Unduhan rusak, coba lagi",errGeneric:"Terjadi kesalahan",drmTitle:"Perlindungan tambahan",drmBody:"Game ini memakai perlindungan tambahan ({drm}). Kamu harus mengunduh crack terpisah dan menerapkannya setelah instalasi.",continue:"Lanjutkan",cancel:"Batal",dlc:"Buka DLC",dlcRemove:"Hapus DLC",dlcAdding:"Membuka DLC...",dlcRemoving:"Menghapus DLC...",dlcAdded:"DLC dibuka",dlcRemoved:"DLC dihapus",dlcNone:"Game ini tidak punya DLC"},
};

const ISO_LANGS={en:"english",fr:"french",de:"german",es:"spanish","es-419":"latam",it:"italian",pt:"portuguese","pt-br":"brazilian",ru:"russian",pl:"polish",nl:"dutch",da:"danish",sv:"swedish",no:"norwegian",nb:"norwegian",nn:"norwegian",fi:"finnish",cs:"czech",hu:"hungarian",ro:"romanian",bg:"bulgarian",el:"greek",tr:"turkish",uk:"ukrainian",ja:"japanese",ko:"koreana",zh:"schinese","zh-cn":"schinese","zh-sg":"schinese","zh-hans":"schinese","zh-tw":"tchinese","zh-hk":"tchinese","zh-hant":"tchinese",th:"thai",vi:"vietnamese",id:"indonesian"};

function resolveLang(value){
  if(typeof value!=="string")return null;
  const v=value.trim().toLowerCase().replace(/_/g,"-");
  if(!v)return null;
  if(STRINGS[v])return v;
  if(ISO_LANGS[v])return ISO_LANGS[v];
  if(v.startsWith("es-")&&v!=="es-es")return "latam";
  const base=v.split("-")[0];
  return ISO_LANGS[base]||null;
}

function lang(){
  const candidates=[];
  try{const m=document.cookie.match(/(?:^|;\s*)Steam_Language=([^;]+)/);if(m)candidates.push(decodeURIComponent(m[1]))}catch(err){}
  try{candidates.push(SteamClient.Settings.GetLanguage())}catch(err){}
  try{candidates.push(document.documentElement.lang)}catch(err){}
  try{candidates.push(...(navigator.languages||[]),navigator.language)}catch(err){}
  for(const value of candidates){const found=resolveLang(value);if(found)return found}
  return "english";
}

function table(){return STRINGS[lang()]||STRINGS.english}

function t(key){return table()[key]||STRINGS.english[key]}

function friendly(message){
  const text=String(message||"");
  if(text.indexOf("401")>=0||/invalid hubcap api key|unauthorized/i.test(text))return t("errKey");
  if(text.indexOf("429")>=0||/rate limit|daily limit/i.test(text))return t("errQuota");
  if(text.indexOf("404")>=0||/does not have this file/i.test(text))return t("errUnavailable");
  if(text.indexOf("config.yaml not found")>=0)return t("errConfig");
  if(text.indexOf("HubcapApiKey is missing")>=0)return t("errNoKey");
  if(text.indexOf("not a ZIP")>=0)return t("errCorrupt");
  if(text.indexOf("no DLC depot")>=0)return t("dlcNone");
  if(text.length>70)return text.slice(0,70)+"...";
  return text||t("errGeneric");
}

function createButton(id,label,icon){
  const a=document.createElement("a");
  a.id=id;
  a.className="btnv6_blue_hoverfade btn_medium";
  a.style.marginRight="0.28em";
  a.title=label;
  const span=document.createElement("span");
  span.dataset.tooltipText=label;
  const img=document.createElement("img");
  img.className="ico16";
  img.src=icon;
  img.style.cssText="width:16px;height:16px;vertical-align:middle;background:none";
  const text=document.createElement("span");
  text.textContent=label;
  text.style.cssText="margin-left:6px;vertical-align:middle";
  span.appendChild(img);
  span.appendChild(text);
  a.appendChild(span);
  return a;
}

function htmlToText(html){
  const withBreaks=String(html).replace(/<br\s*\/?>/gi,", ");
  const text=new DOMParser().parseFromString(withBreaks,"text/html").body.textContent||"";
  return text.replace(/\s+/g," ").replace(/(,\s*)+/g,", ").replace(/^[,\s]+|[,\s]+$/g,"");
}

const appDetailsCache={};
async function appDetails(appId){
  if(!(appId in appDetailsCache)){
    appDetailsCache[appId]=(async()=>{
      try{
        const res=await fetch("/api/appdetails?appids="+appId);
        const data=await res.json();
        const entry=data&&data[appId];
        return entry&&entry.success?entry.data:null;
      }catch(err){return null}
    })();
  }
  return appDetailsCache[appId];
}

// Hubcap has no files for a game that isn't out yet
async function isComingSoon(appId){
  const data=await appDetails(appId);
  return !!(data&&data.release_date&&data.release_date.coming_soon);
}
function isUnavailable(error){return friendly(error)===t("errUnavailable")}

async function getDrm(appId){
  const data=await appDetails(appId);
  if(data&&data.drm_notice)return htmlToText(data.drm_notice);
  const body=document.body.innerText||"";
  if(/denuvo/i.test(body))return "Denuvo Anti-Tamper";
  return "";
}

function confirmDialog(title,message,onContinue){
  const overlay=document.createElement("div");
  overlay.style.cssText="position:fixed;inset:0;background:rgba(0,0,0,.65);z-index:99999;display:flex;align-items:center;justify-content:center";
  const box=document.createElement("div");
  box.style.cssText="background:#1b2838;color:#c6d4df;border:1px solid #2a475e;border-radius:3px;max-width:470px;padding:22px;font:14px 'Motiva Sans',Arial,sans-serif;box-shadow:0 0 24px rgba(0,0,0,.6)";
  const heading=document.createElement("div");
  heading.textContent=title;
  heading.style.cssText="font-size:16px;color:#fff;padding-bottom:10px";
  const paragraph=document.createElement("div");
  paragraph.textContent=message;
  paragraph.style.cssText="line-height:1.55;padding-bottom:20px;color:#a4b3bd";
  const row=document.createElement("div");
  row.style.cssText="display:flex;gap:10px;justify-content:flex-end";
  const cancel=document.createElement("button");
  cancel.textContent=t("cancel");
  cancel.style.cssText="padding:8px 16px;cursor:pointer";
  const proceed=document.createElement("button");
  proceed.textContent=t("continue");
  proceed.style.cssText="padding:8px 16px;cursor:pointer;background:linear-gradient(to bottom,#75b022,#588a1b);color:#d2efa9;border:none;border-radius:2px";
  cancel.addEventListener("click",()=>overlay.remove());
  proceed.addEventListener("click",()=>{overlay.remove();if(onContinue)onContinue()});
  if(!onContinue){cancel.style.display="none";proceed.textContent=wt("ok")}
  row.appendChild(cancel);
  row.appendChild(proceed);
  box.appendChild(heading);
  box.appendChild(paragraph);
  box.appendChild(row);
  overlay.appendChild(box);
  document.body.appendChild(overlay);
}

function resolveAppId(){
  const dlcLink=document.querySelector("div.game_area_bubble.game_area_dlc_bubble div > p > a");
  return((dlcLink&&dlcLink.href||location.href).match(/\/app\/(\d+)/)||[])[1];
}

let owned=new Set();
async function loadOwned(){
  try{
    const res=await fetch("/dynamicstore/userdata/",{credentials:"include"});
    const data=await res.json();
    owned=new Set((data.rgOwnedApps||[]).map(Number));
  }catch(err){console.warn("[Hubcap]",err)}
}

async function perform(button,appId,mode){
  if(button.dataset.busy)return;
  button.dataset.busy="1";
  const text=button.querySelector("span > span");
  const original=text.textContent;
  const restore=()=>{text.textContent=original;delete button.dataset.busy;};
  const labels={
    add:[t("adding"),t("added")],
    remove:[t("removing"),t("removed")],
    dlc:[t("dlcAdding"),t("dlcAdded")],
    dlcRemove:[t("dlcRemoving"),t("dlcRemoved")],
  }[mode];
  text.textContent=labels[0];
  try{
    let raw;
    if(mode==="add")raw=await addGame({app_id:Number(appId)});
    else if(mode==="remove")raw=await deleteGame({app_id:Number(appId)});
    else if(mode==="dlc")raw=await addDlc({app_id:Number(appId)});
    else raw=await deleteDlc({app_id:Number(appId)});
    const res=JSON.parse(raw);
    if(res.success){
      text.textContent=labels[1];
      button.style.opacity="0.7";
      delete button.dataset.busy;
      return;
    }
    if(mode==="add"&&isUnavailable(res.error)&&await isComingSoon(appId)){
      text.textContent=wt("notReleased");
      button.title=wt("notReleasedBody");
      confirmDialog(wt("notReleasedTitle"),wt("notReleasedBody"),null);
      setTimeout(restore,6000);
      return;
    }
    text.textContent=friendly(res.error);
    button.title=res.error||"";
    console.error("[Hubcap]",res.error);
  }catch(err){
    text.textContent=friendly(err);
  }
  setTimeout(restore,6000);
}

let lastPath="";
async function run(){
  if(location.pathname===lastPath)return;
  lastPath=location.pathname;
  document.getElementById(BUTTON_ID)?.remove();
  document.getElementById(DLC_BUTTON_ID)?.remove();
  if(!/\/app\/\d+/.test(location.pathname))return;

  const appId=resolveAppId();
  if(!appId)return;

  let state={exists:false,dlcExists:false};
  try{state=JSON.parse(await checkLua({app_id:Number(appId)}))}catch{}

  if(!owned.size)await loadOwned();
  const isOwned=owned.has(Number(appId));
  const hasDlc=document.querySelectorAll(".game_area_dlc_row").length>0;

  if(isOwned&&!hasDlc)return;

  let container;
  try{container=await MILLENNIUM.Millennium.findElement(document,".apphub_OtherSiteInfo",5000);}
  catch{return;}
  container=container&&(container[0]||container);
  if(!container)return;

  if(isOwned){
    const dlc=createButton(DLC_BUTTON_ID,state.dlcExists?t("dlcRemove"):t("dlc"),state.dlcExists?ICON_REMOVE:ICON_ADD);
    dlc.addEventListener("click",event=>{event.preventDefault();perform(dlc,appId,state.dlcExists?"dlcRemove":"dlc")});
    container.insertBefore(dlc,container.firstChild);
    return;
  }

  const main=createButton(BUTTON_ID,state.exists?t("remove"):t("add"),state.exists?ICON_REMOVE:ICON_ADD);
  main.addEventListener("click",async event=>{
    event.preventDefault();
    if(main.dataset.busy)return;
    if(state.exists){perform(main,appId,"remove");return}
    const drm=await getDrm(appId);
    if(drm){confirmDialog(t("drmTitle"),t("drmBody").replace("{drm}",drm),()=>perform(main,appId,"add"));return}
    perform(main,appId,"add");
  });
  container.insertBefore(main,container.firstChild);
}

setInterval(run,1000);
// ==== hubcap wishlist (generated from tools/ui/wishlist.js) ====
const listAddedGames=__wrapped_callable__("ListAddedGames");
const resolveSteamId=__wrapped_callable__("ResolveSteamId");
const getUsage=__wrapped_callable__("GetUsage");
const WL_STRINGS={"english":{"addAll":"Add everything ({n})","nothing":"Everything is already added","stop":"Stop","confirmTitle":"Add the whole wishlist?","confirmBody":"{n} games will be added one by one. Each one uses a download from your Hubcap quota ({left} left today).","confirmBodyNoQuota":"{n} games will be added one by one. Each one uses a download from your daily Hubcap quota.","progress":"Adding {name}…","done":"Done: {ok} added, {fail} failed (not available on Hubcap yet, for example).","stopped":"Stopped: {ok} added.","quota":"Daily quota reached: {ok} added, try the rest tomorrow.","notReleased":"Not released yet","notReleasedTitle":"Game not released yet","notReleasedBody":"This game isn't out yet, so Hubcap doesn't have its files and adding it can't work for now. Try again when it releases: it should work then.","ok":"OK","soonCount":"{soon} not released yet"},"french":{"addAll":"Tout ajouter ({n})","nothing":"Tout est déjà ajouté","stop":"Arrêter","confirmTitle":"Ajouter toute la liste de souhaits ?","confirmBody":"{n} jeux vont être ajoutés un par un. Chacun utilise un téléchargement de ton quota Hubcap ({left} restants aujourd'hui).","confirmBodyNoQuota":"{n} jeux vont être ajoutés un par un. Chacun utilise un téléchargement de ton quota Hubcap du jour.","progress":"Ajout de {name}…","done":"Terminé : {ok} ajoutés, {fail} en échec (pas encore disponibles sur Hubcap, par exemple).","stopped":"Arrêté : {ok} ajoutés.","quota":"Quota du jour atteint : {ok} ajoutés, réessaie demain pour le reste.","notReleased":"Pas encore sorti","notReleasedTitle":"Jeu pas encore sorti","notReleasedBody":"Ce jeu n'est pas encore sorti : Hubcap n'a donc pas encore ses fichiers et l'ajout ne peut pas fonctionner pour l'instant. Réessaie à sa sortie, ça devrait marcher.","ok":"OK","soonCount":"{soon} pas encore sortis"},"german":{"addAll":"Alles hinzufügen ({n})","nothing":"Alles ist schon hinzugefügt","stop":"Stoppen","confirmTitle":"Die ganze Wunschliste hinzufügen?","confirmBody":"{n} Spiele werden nacheinander hinzugefügt. Jedes verbraucht einen Download deines Hubcap-Kontingents ({left} heute übrig).","confirmBodyNoQuota":"{n} Spiele werden nacheinander hinzugefügt. Jedes verbraucht einen Download deines täglichen Hubcap-Kontingents.","progress":"{name} wird hinzugefügt…","done":"Fertig: {ok} hinzugefügt, {fail} fehlgeschlagen (z. B. noch nicht auf Hubcap verfügbar).","stopped":"Gestoppt: {ok} hinzugefügt.","quota":"Tageslimit erreicht: {ok} hinzugefügt, den Rest morgen versuchen.","notReleased":"Noch nicht erschienen","notReleasedTitle":"Spiel noch nicht erschienen","notReleasedBody":"Dieses Spiel ist noch nicht erschienen, daher hat Hubcap seine Dateien noch nicht und das Hinzufügen klappt vorerst nicht. Versuche es zum Release erneut, dann sollte es funktionieren.","ok":"OK","soonCount":"{soon} noch nicht erschienen"},"spanish":{"addAll":"Añadir todo ({n})","nothing":"Todo está ya añadido","stop":"Detener","confirmTitle":"¿Añadir toda la lista de deseados?","confirmBody":"Se añadirán {n} juegos uno a uno. Cada uno usa una descarga de tu cuota de Hubcap (quedan {left} hoy).","confirmBodyNoQuota":"Se añadirán {n} juegos uno a uno. Cada uno usa una descarga de tu cuota diaria de Hubcap.","progress":"Añadiendo {name}…","done":"Terminado: {ok} añadidos, {fail} fallidos (aún no disponibles en Hubcap, por ejemplo).","stopped":"Detenido: {ok} añadidos.","quota":"Cuota diaria agotada: {ok} añadidos, intenta el resto mañana.","notReleased":"Aún no disponible","notReleasedTitle":"Juego aún no lanzado","notReleasedBody":"Este juego aún no ha salido, así que Hubcap todavía no tiene sus archivos y añadirlo no puede funcionar por ahora. Inténtalo de nuevo cuando salga: debería funcionar.","ok":"Aceptar","soonCount":"{soon} aún no lanzados"},"latam":{"addAll":"Agregar todo ({n})","nothing":"Todo ya está agregado","stop":"Detener","confirmTitle":"¿Agregar toda la lista de deseados?","confirmBody":"Se agregarán {n} juegos uno por uno. Cada uno usa una descarga de tu cuota de Hubcap (quedan {left} hoy).","confirmBodyNoQuota":"Se agregarán {n} juegos uno por uno. Cada uno usa una descarga de tu cuota diaria de Hubcap.","progress":"Agregando {name}…","done":"Listo: {ok} agregados, {fail} fallidos (aún no disponibles en Hubcap, por ejemplo).","stopped":"Detenido: {ok} agregados.","quota":"Cuota diaria agotada: {ok} agregados, intenta el resto mañana.","notReleased":"Aún no disponible","notReleasedTitle":"Juego aún no lanzado","notReleasedBody":"Este juego aún no salió, así que Hubcap todavía no tiene sus archivos y agregarlo no puede funcionar por ahora. Vuelve a intentarlo cuando salga: debería funcionar.","ok":"Aceptar","soonCount":"{soon} aún no lanzados"},"italian":{"addAll":"Aggiungi tutto ({n})","nothing":"È già tutto aggiunto","stop":"Ferma","confirmTitle":"Aggiungere tutta la lista dei desideri?","confirmBody":"{n} giochi verranno aggiunti uno alla volta. Ognuno usa un download della tua quota Hubcap ({left} rimasti oggi).","confirmBodyNoQuota":"{n} giochi verranno aggiunti uno alla volta. Ognuno usa un download della tua quota giornaliera Hubcap.","progress":"Aggiunta di {name}…","done":"Fatto: {ok} aggiunti, {fail} non riusciti (ad es. non ancora disponibili su Hubcap).","stopped":"Fermato: {ok} aggiunti.","quota":"Quota giornaliera esaurita: {ok} aggiunti, riprova domani per il resto.","notReleased":"Non ancora uscito","notReleasedTitle":"Gioco non ancora uscito","notReleasedBody":"Questo gioco non è ancora uscito, quindi Hubcap non ha ancora i suoi file e aggiungerlo per ora non può funzionare. Riprova all'uscita: dovrebbe funzionare.","ok":"OK","soonCount":"{soon} non ancora usciti"},"portuguese":{"addAll":"Adicionar tudo ({n})","nothing":"Já está tudo adicionado","stop":"Parar","confirmTitle":"Adicionar toda a lista de desejos?","confirmBody":"{n} jogos vão ser adicionados um a um. Cada um usa uma transferência da tua quota Hubcap ({left} restantes hoje).","confirmBodyNoQuota":"{n} jogos vão ser adicionados um a um. Cada um usa uma transferência da tua quota diária Hubcap.","progress":"A adicionar {name}…","done":"Concluído: {ok} adicionados, {fail} falharam (ainda não disponíveis no Hubcap, por exemplo).","stopped":"Parado: {ok} adicionados.","quota":"Quota diária atingida: {ok} adicionados, tenta o resto amanhã.","notReleased":"Ainda não lançado","notReleasedTitle":"Jogo ainda não lançado","notReleasedBody":"Este jogo ainda não saiu, por isso o Hubcap ainda não tem os ficheiros e adicioná-lo não pode funcionar por agora. Tenta de novo no lançamento: deve funcionar.","ok":"OK","soonCount":"{soon} ainda não lançados"},"brazilian":{"addAll":"Adicionar tudo ({n})","nothing":"Tudo já foi adicionado","stop":"Parar","confirmTitle":"Adicionar toda a lista de desejos?","confirmBody":"{n} jogos serão adicionados um por um. Cada um usa um download da sua cota Hubcap ({left} restantes hoje).","confirmBodyNoQuota":"{n} jogos serão adicionados um por um. Cada um usa um download da sua cota diária Hubcap.","progress":"Adicionando {name}…","done":"Pronto: {ok} adicionados, {fail} falharam (ainda não disponíveis no Hubcap, por exemplo).","stopped":"Parado: {ok} adicionados.","quota":"Cota diária atingida: {ok} adicionados, tente o resto amanhã.","notReleased":"Ainda não lançado","notReleasedTitle":"Jogo ainda não lançado","notReleasedBody":"Este jogo ainda não saiu, então o Hubcap ainda não tem os arquivos e adicioná-lo não pode funcionar por enquanto. Tente de novo no lançamento: deve funcionar.","ok":"OK","soonCount":"{soon} ainda não lançados"},"russian":{"addAll":"Добавить всё ({n})","nothing":"Всё уже добавлено","stop":"Остановить","confirmTitle":"Добавить весь список желаемого?","confirmBody":"{n} игр будут добавлены по одной. Каждая расходует одну загрузку из квоты Hubcap (осталось сегодня: {left}).","confirmBodyNoQuota":"{n} игр будут добавлены по одной. Каждая расходует одну загрузку из дневной квоты Hubcap.","progress":"Добавление: {name}…","done":"Готово: добавлено {ok}, ошибок {fail} (например, игра ещё недоступна в Hubcap).","stopped":"Остановлено: добавлено {ok}.","quota":"Дневная квота исчерпана: добавлено {ok}, остальное — завтра.","notReleased":"Ещё не вышла","notReleasedTitle":"Игра ещё не вышла","notReleasedBody":"Эта игра ещё не вышла, поэтому у Hubcap пока нет её файлов и добавление сейчас не сработает. Попробуйте снова после релиза — тогда всё должно получиться.","ok":"OK","soonCount":"ещё не вышли: {soon}"},"polish":{"addAll":"Dodaj wszystko ({n})","nothing":"Wszystko jest już dodane","stop":"Zatrzymaj","confirmTitle":"Dodać całą listę życzeń?","confirmBody":"{n} gier zostanie dodanych po kolei. Każda zużywa jedno pobranie z limitu Hubcap (dziś zostało {left}).","confirmBodyNoQuota":"{n} gier zostanie dodanych po kolei. Każda zużywa jedno pobranie z dziennego limitu Hubcap.","progress":"Dodawanie: {name}…","done":"Gotowe: dodano {ok}, nieudane {fail} (np. jeszcze niedostępne w Hubcap).","stopped":"Zatrzymano: dodano {ok}.","quota":"Dzienny limit wyczerpany: dodano {ok}, resztę spróbuj jutro.","notReleased":"Jeszcze nie wydana","notReleasedTitle":"Gra jeszcze nie wydana","notReleasedBody":"Ta gra jeszcze nie wyszła, więc Hubcap nie ma jeszcze jej plików i dodanie na razie nie zadziała. Spróbuj ponownie w dniu premiery – wtedy powinno działać.","ok":"OK","soonCount":"jeszcze niewydane: {soon}"},"dutch":{"addAll":"Alles toevoegen ({n})","nothing":"Alles is al toegevoegd","stop":"Stoppen","confirmTitle":"De hele verlanglijst toevoegen?","confirmBody":"{n} games worden een voor een toegevoegd. Elke game gebruikt een download van je Hubcap-quotum ({left} over vandaag).","confirmBodyNoQuota":"{n} games worden een voor een toegevoegd. Elke game gebruikt een download van je dagelijkse Hubcap-quotum.","progress":"{name} toevoegen…","done":"Klaar: {ok} toegevoegd, {fail} mislukt (bijv. nog niet beschikbaar op Hubcap).","stopped":"Gestopt: {ok} toegevoegd.","quota":"Dagquotum bereikt: {ok} toegevoegd, probeer de rest morgen.","notReleased":"Nog niet uit","notReleasedTitle":"Game nog niet uit","notReleasedBody":"Deze game is nog niet uit, dus Hubcap heeft de bestanden nog niet en toevoegen werkt voorlopig niet. Probeer het opnieuw bij de release: dan zou het moeten werken.","ok":"OK","soonCount":"{soon} nog niet uit"},"danish":{"addAll":"Tilføj alt ({n})","nothing":"Alt er allerede tilføjet","stop":"Stop","confirmTitle":"Tilføj hele ønskelisten?","confirmBody":"{n} spil tilføjes et ad gangen. Hvert spil bruger en download af din Hubcap-kvote ({left} tilbage i dag).","confirmBodyNoQuota":"{n} spil tilføjes et ad gangen. Hvert spil bruger en download af din daglige Hubcap-kvote.","progress":"Tilføjer {name}…","done":"Færdig: {ok} tilføjet, {fail} mislykkedes (f.eks. endnu ikke tilgængelige på Hubcap).","stopped":"Stoppet: {ok} tilføjet.","quota":"Dagskvote nået: {ok} tilføjet, prøv resten i morgen.","notReleased":"Ikke udkommet endnu","notReleasedTitle":"Spillet er ikke udkommet endnu","notReleasedBody":"Spillet er ikke udkommet endnu, så Hubcap har ikke filerne, og tilføjelsen kan ikke virke lige nu. Prøv igen, når det udkommer – så burde det virke.","ok":"OK","soonCount":"{soon} ikke udkommet endnu"},"swedish":{"addAll":"Lägg till allt ({n})","nothing":"Allt är redan tillagt","stop":"Stoppa","confirmTitle":"Lägga till hela önskelistan?","confirmBody":"{n} spel läggs till ett i taget. Varje spel använder en nedladdning av din Hubcap-kvot ({left} kvar i dag).","confirmBodyNoQuota":"{n} spel läggs till ett i taget. Varje spel använder en nedladdning av din dagliga Hubcap-kvot.","progress":"Lägger till {name}…","done":"Klart: {ok} tillagda, {fail} misslyckades (t.ex. ännu inte tillgängliga på Hubcap).","stopped":"Stoppat: {ok} tillagda.","quota":"Dagskvoten nådd: {ok} tillagda, försök med resten i morgon.","notReleased":"Inte släppt än","notReleasedTitle":"Spelet är inte släppt än","notReleasedBody":"Spelet har inte släppts än, så Hubcap har inte dess filer och det går inte att lägga till just nu. Försök igen när det släpps – då bör det fungera.","ok":"OK","soonCount":"{soon} inte släppta än"},"norwegian":{"addAll":"Legg til alt ({n})","nothing":"Alt er allerede lagt til","stop":"Stopp","confirmTitle":"Legge til hele ønskelisten?","confirmBody":"{n} spill legges til ett om gangen. Hvert spill bruker en nedlasting av Hubcap-kvoten din ({left} igjen i dag).","confirmBodyNoQuota":"{n} spill legges til ett om gangen. Hvert spill bruker en nedlasting av den daglige Hubcap-kvoten din.","progress":"Legger til {name}…","done":"Ferdig: {ok} lagt til, {fail} mislyktes (f.eks. ikke tilgjengelig på Hubcap ennå).","stopped":"Stoppet: {ok} lagt til.","quota":"Dagskvoten er nådd: {ok} lagt til, prøv resten i morgen.","notReleased":"Ikke lansert ennå","notReleasedTitle":"Spillet er ikke lansert ennå","notReleasedBody":"Spillet er ikke lansert ennå, så Hubcap har ikke filene, og det kan ikke legges til akkurat nå. Prøv igjen ved lansering – da bør det fungere.","ok":"OK","soonCount":"{soon} ikke lansert ennå"},"finnish":{"addAll":"Lisää kaikki ({n})","nothing":"Kaikki on jo lisätty","stop":"Pysäytä","confirmTitle":"Lisätäänkö koko toivelista?","confirmBody":"{n} peliä lisätään yksi kerrallaan. Jokainen käyttää yhden latauksen Hubcap-kiintiöstäsi (tänään jäljellä {left}).","confirmBodyNoQuota":"{n} peliä lisätään yksi kerrallaan. Jokainen käyttää yhden latauksen päivittäisestä Hubcap-kiintiöstäsi.","progress":"Lisätään {name}…","done":"Valmis: {ok} lisätty, {fail} epäonnistui (esim. ei vielä saatavilla Hubcapissa).","stopped":"Pysäytetty: {ok} lisätty.","quota":"Päiväkiintiö täynnä: {ok} lisätty, yritä loppuja huomenna.","notReleased":"Ei vielä julkaistu","notReleasedTitle":"Peliä ei ole vielä julkaistu","notReleasedBody":"Peliä ei ole vielä julkaistu, joten Hubcapilla ei ole sen tiedostoja eikä lisääminen toimi vielä. Yritä uudelleen julkaisun jälkeen – silloin sen pitäisi toimia.","ok":"OK","soonCount":"{soon} ei vielä julkaistu"},"czech":{"addAll":"Přidat vše ({n})","nothing":"Vše je už přidáno","stop":"Zastavit","confirmTitle":"Přidat celý seznam přání?","confirmBody":"{n} her bude přidáno jedna po druhé. Každá spotřebuje jedno stažení z tvé kvóty Hubcap (dnes zbývá {left}).","confirmBodyNoQuota":"{n} her bude přidáno jedna po druhé. Každá spotřebuje jedno stažení z tvé denní kvóty Hubcap.","progress":"Přidávání: {name}…","done":"Hotovo: přidáno {ok}, nezdařilo se {fail} (např. zatím nedostupné na Hubcapu).","stopped":"Zastaveno: přidáno {ok}.","quota":"Denní kvóta vyčerpána: přidáno {ok}, zbytek zkus zítra.","notReleased":"Ještě nevyšla","notReleasedTitle":"Hra ještě nevyšla","notReleasedBody":"Tato hra ještě nevyšla, takže Hubcap zatím nemá její soubory a přidání teď nemůže fungovat. Zkus to znovu po vydání – pak by to mělo jít.","ok":"OK","soonCount":"ještě nevyšlo: {soon}"},"hungarian":{"addAll":"Összes hozzáadása ({n})","nothing":"Már minden hozzá van adva","stop":"Leállítás","confirmTitle":"Hozzáadod a teljes kívánságlistát?","confirmBody":"{n} játék kerül hozzáadásra egyenként. Mindegyik egy letöltést használ a Hubcap-kvótádból (ma még {left} maradt).","confirmBodyNoQuota":"{n} játék kerül hozzáadásra egyenként. Mindegyik egy letöltést használ a napi Hubcap-kvótádból.","progress":"{name} hozzáadása…","done":"Kész: {ok} hozzáadva, {fail} sikertelen (pl. még nem érhető el a Hubcapen).","stopped":"Leállítva: {ok} hozzáadva.","quota":"Elérted a napi kvótát: {ok} hozzáadva, a többit holnap próbáld.","notReleased":"Még nem jelent meg","notReleasedTitle":"A játék még nem jelent meg","notReleasedBody":"Ez a játék még nem jelent meg, ezért a Hubcapnek még nincsenek meg a fájljai, és a hozzáadás egyelőre nem működhet. Próbáld újra a megjelenéskor, akkor működnie kell.","ok":"OK","soonCount":"{soon} még nem jelent meg"},"romanian":{"addAll":"Adaugă tot ({n})","nothing":"Totul e deja adăugat","stop":"Oprește","confirmTitle":"Adaugi toată lista de dorințe?","confirmBody":"{n} jocuri vor fi adăugate unul câte unul. Fiecare folosește o descărcare din cota ta Hubcap ({left} rămase azi).","confirmBodyNoQuota":"{n} jocuri vor fi adăugate unul câte unul. Fiecare folosește o descărcare din cota ta zilnică Hubcap.","progress":"Se adaugă {name}…","done":"Gata: {ok} adăugate, {fail} eșuate (de ex. încă indisponibile pe Hubcap).","stopped":"Oprit: {ok} adăugate.","quota":"Cota zilnică atinsă: {ok} adăugate, încearcă restul mâine.","notReleased":"Încă nelansat","notReleasedTitle":"Joc încă nelansat","notReleasedBody":"Jocul nu a fost lansat încă, așa că Hubcap nu are încă fișierele lui și adăugarea nu poate funcționa deocamdată. Încearcă din nou la lansare: ar trebui să meargă.","ok":"OK","soonCount":"{soon} încă nelansate"},"bulgarian":{"addAll":"Добави всичко ({n})","nothing":"Всичко вече е добавено","stop":"Спри","confirmTitle":"Да се добави ли целият списък с желания?","confirmBody":"{n} игри ще бъдат добавени една по една. Всяка използва едно изтегляне от квотата ти в Hubcap (остават {left} днес).","confirmBodyNoQuota":"{n} игри ще бъдат добавени една по една. Всяка използва едно изтегляне от дневната ти квота в Hubcap.","progress":"Добавяне на {name}…","done":"Готово: добавени {ok}, неуспешни {fail} (напр. още не са налични в Hubcap).","stopped":"Спряно: добавени {ok}.","quota":"Дневната квота е изчерпана: добавени {ok}, опитай останалите утре.","notReleased":"Още не е излязла","notReleasedTitle":"Играта още не е излязла","notReleasedBody":"Тази игра още не е излязла, затова Hubcap все още няма файловете ѝ и добавянето засега не може да сработи. Опитай отново при излизането ѝ – тогава би трябвало да работи.","ok":"OK","soonCount":"още неизлезли: {soon}"},"greek":{"addAll":"Προσθήκη όλων ({n})","nothing":"Όλα έχουν ήδη προστεθεί","stop":"Διακοπή","confirmTitle":"Προσθήκη όλης της λίστας επιθυμιών;","confirmBody":"{n} παιχνίδια θα προστεθούν ένα-ένα. Το καθένα χρησιμοποιεί μία λήψη από το όριο Hubcap σου (απομένουν {left} σήμερα).","confirmBodyNoQuota":"{n} παιχνίδια θα προστεθούν ένα-ένα. Το καθένα χρησιμοποιεί μία λήψη από το ημερήσιο όριο Hubcap σου.","progress":"Προσθήκη του {name}…","done":"Ολοκληρώθηκε: {ok} προστέθηκαν, {fail} απέτυχαν (π.χ. δεν είναι ακόμη διαθέσιμα στο Hubcap).","stopped":"Διακόπηκε: {ok} προστέθηκαν.","quota":"Συμπληρώθηκε το ημερήσιο όριο: {ok} προστέθηκαν, δοκίμασε τα υπόλοιπα αύριο.","notReleased":"Δεν έχει κυκλοφορήσει","notReleasedTitle":"Το παιχνίδι δεν έχει κυκλοφορήσει ακόμη","notReleasedBody":"Αυτό το παιχνίδι δεν έχει κυκλοφορήσει ακόμη, οπότε το Hubcap δεν έχει τα αρχεία του και η προσθήκη δεν μπορεί να λειτουργήσει προς το παρόν. Δοκίμασε ξανά όταν κυκλοφορήσει: θα πρέπει να δουλέψει.","ok":"OK","soonCount":"{soon} δεν έχουν κυκλοφορήσει"},"turkish":{"addAll":"Hepsini ekle ({n})","nothing":"Hepsi zaten eklendi","stop":"Durdur","confirmTitle":"Tüm istek listesi eklensin mi?","confirmBody":"{n} oyun tek tek eklenecek. Her biri Hubcap kotandan bir indirme kullanır (bugün {left} kaldı).","confirmBodyNoQuota":"{n} oyun tek tek eklenecek. Her biri günlük Hubcap kotandan bir indirme kullanır.","progress":"{name} ekleniyor…","done":"Bitti: {ok} eklendi, {fail} başarısız (ör. Hubcap'te henüz yok).","stopped":"Durduruldu: {ok} eklendi.","quota":"Günlük kota doldu: {ok} eklendi, kalanları yarın dene.","notReleased":"Henüz çıkmadı","notReleasedTitle":"Oyun henüz çıkmadı","notReleasedBody":"Bu oyun henüz çıkmadı; Hubcap'te dosyaları henüz yok ve şimdilik eklenemez. Çıktığında tekrar dene, o zaman çalışması gerekir.","ok":"Tamam","soonCount":"{soon} henüz çıkmadı"},"ukrainian":{"addAll":"Додати все ({n})","nothing":"Усе вже додано","stop":"Зупинити","confirmTitle":"Додати весь список бажаного?","confirmBody":"{n} ігор буде додано по одній. Кожна використовує одне завантаження з квоти Hubcap (сьогодні лишилося {left}).","confirmBodyNoQuota":"{n} ігор буде додано по одній. Кожна використовує одне завантаження з денної квоти Hubcap.","progress":"Додавання: {name}…","done":"Готово: додано {ok}, помилок {fail} (наприклад, гра ще недоступна в Hubcap).","stopped":"Зупинено: додано {ok}.","quota":"Денну квоту вичерпано: додано {ok}, решту — завтра.","notReleased":"Ще не вийшла","notReleasedTitle":"Гра ще не вийшла","notReleasedBody":"Ця гра ще не вийшла, тож Hubcap поки не має її файлів і додавання зараз не спрацює. Спробуйте знову після релізу — тоді все має вийти.","ok":"OK","soonCount":"ще не вийшли: {soon}"},"japanese":{"addAll":"すべて追加 ({n})","nothing":"すべて追加済みです","stop":"停止","confirmTitle":"ウィッシュリストをすべて追加しますか？","confirmBody":"{n} 本のゲームを 1 本ずつ追加します。1 本ごとに Hubcap の割り当てを 1 回使います（本日の残り {left} 回）。","confirmBodyNoQuota":"{n} 本のゲームを 1 本ずつ追加します。1 本ごとに Hubcap の 1 日の割り当てを 1 回使います。","progress":"{name} を追加しています…","done":"完了: {ok} 本追加、{fail} 本失敗（例: まだ Hubcap にない）。","stopped":"停止: {ok} 本追加。","quota":"1 日の割り当てに達しました: {ok} 本追加。残りは明日お試しください。","notReleased":"未発売","notReleasedTitle":"まだ発売されていません","notReleasedBody":"このゲームはまだ発売されていないため、Hubcap にファイルがなく、今は追加できません。発売後にもう一度お試しください。そのときは動作するはずです。","ok":"OK","soonCount":"未発売 {soon} 本"},"koreana":{"addAll":"모두 추가 ({n})","nothing":"이미 모두 추가됨","stop":"중지","confirmTitle":"찜 목록 전체를 추가할까요?","confirmBody":"게임 {n}개를 하나씩 추가합니다. 각 게임마다 Hubcap 할당량에서 다운로드 1회를 사용합니다 (오늘 {left}회 남음).","confirmBodyNoQuota":"게임 {n}개를 하나씩 추가합니다. 각 게임마다 Hubcap 일일 할당량에서 다운로드 1회를 사용합니다.","progress":"{name} 추가 중…","done":"완료: {ok}개 추가, {fail}개 실패 (예: 아직 Hubcap에 없음).","stopped":"중지됨: {ok}개 추가.","quota":"일일 할당량 도달: {ok}개 추가, 나머지는 내일 시도하세요.","notReleased":"미출시","notReleasedTitle":"아직 출시되지 않은 게임","notReleasedBody":"이 게임은 아직 출시되지 않아 Hubcap에 파일이 없으므로 지금은 추가할 수 없습니다. 출시 후 다시 시도하세요. 그때는 작동할 것입니다.","ok":"확인","soonCount":"미출시 {soon}개"},"schinese":{"addAll":"全部添加 ({n})","nothing":"已全部添加","stop":"停止","confirmTitle":"添加整个愿望单？","confirmBody":"将逐个添加 {n} 款游戏。每款会占用一次 Hubcap 下载配额（今日剩余 {left} 次）。","confirmBodyNoQuota":"将逐个添加 {n} 款游戏。每款会占用一次 Hubcap 每日下载配额。","progress":"正在添加 {name}…","done":"完成：已添加 {ok} 款，失败 {fail} 款（例如 Hubcap 上尚未提供）。","stopped":"已停止：已添加 {ok} 款。","quota":"已达每日配额：已添加 {ok} 款，其余请明天再试。","notReleased":"尚未发售","notReleasedTitle":"游戏尚未发售","notReleasedBody":"此游戏尚未发售，Hubcap 还没有它的文件，因此暂时无法添加。请在发售后再试，届时应该可以正常添加。","ok":"确定","soonCount":"{soon} 款尚未发售"},"tchinese":{"addAll":"全部新增 ({n})","nothing":"已全部新增","stop":"停止","confirmTitle":"新增整個願望清單？","confirmBody":"將逐一新增 {n} 款遊戲。每款會占用一次 Hubcap 下載配額（今日剩餘 {left} 次）。","confirmBodyNoQuota":"將逐一新增 {n} 款遊戲。每款會占用一次 Hubcap 每日下載配額。","progress":"正在新增 {name}…","done":"完成：已新增 {ok} 款，失敗 {fail} 款（例如 Hubcap 上尚未提供）。","stopped":"已停止：已新增 {ok} 款。","quota":"已達每日配額：已新增 {ok} 款，其餘請明天再試。","notReleased":"尚未發售","notReleasedTitle":"遊戲尚未發售","notReleasedBody":"此遊戲尚未發售，Hubcap 還沒有它的檔案，因此暫時無法新增。請在發售後再試，屆時應該可以正常新增。","ok":"確定","soonCount":"{soon} 款尚未發售"},"thai":{"addAll":"เพิ่มทั้งหมด ({n})","nothing":"เพิ่มครบแล้ว","stop":"หยุด","confirmTitle":"เพิ่มรายการที่อยากได้ทั้งหมดใช่ไหม?","confirmBody":"จะเพิ่มเกม {n} เกมทีละเกม แต่ละเกมใช้การดาวน์โหลด 1 ครั้งจากโควตา Hubcap (เหลือ {left} ครั้งวันนี้)","confirmBodyNoQuota":"จะเพิ่มเกม {n} เกมทีละเกม แต่ละเกมใช้การดาวน์โหลด 1 ครั้งจากโควตา Hubcap รายวัน","progress":"กำลังเพิ่ม {name}…","done":"เสร็จสิ้น: เพิ่มแล้ว {ok} เกม ล้มเหลว {fail} เกม (เช่น ยังไม่มีใน Hubcap)","stopped":"หยุดแล้ว: เพิ่มแล้ว {ok} เกม","quota":"ถึงโควตารายวันแล้ว: เพิ่มแล้ว {ok} เกม ลองที่เหลือพรุ่งนี้","notReleased":"ยังไม่วางจำหน่าย","notReleasedTitle":"เกมยังไม่วางจำหน่าย","notReleasedBody":"เกมนี้ยังไม่วางจำหน่าย Hubcap จึงยังไม่มีไฟล์ของเกม และยังเพิ่มไม่ได้ตอนนี้ ลองใหม่อีกครั้งเมื่อเกมวางจำหน่าย ซึ่งน่าจะใช้ได้","ok":"ตกลง","soonCount":"ยังไม่วางจำหน่าย {soon} เกม"},"vietnamese":{"addAll":"Thêm tất cả ({n})","nothing":"Đã thêm tất cả","stop":"Dừng","confirmTitle":"Thêm toàn bộ danh sách mong muốn?","confirmBody":"Sẽ thêm lần lượt {n} trò chơi. Mỗi trò dùng một lượt tải trong hạn mức Hubcap của bạn (hôm nay còn {left}).","confirmBodyNoQuota":"Sẽ thêm lần lượt {n} trò chơi. Mỗi trò dùng một lượt tải trong hạn mức Hubcap hằng ngày.","progress":"Đang thêm {name}…","done":"Xong: đã thêm {ok}, thất bại {fail} (ví dụ chưa có trên Hubcap).","stopped":"Đã dừng: đã thêm {ok}.","quota":"Đã hết hạn mức ngày: đã thêm {ok}, thử phần còn lại vào ngày mai.","notReleased":"Chưa phát hành","notReleasedTitle":"Trò chơi chưa phát hành","notReleasedBody":"Trò chơi này chưa phát hành nên Hubcap chưa có tệp của nó và hiện chưa thể thêm. Hãy thử lại khi trò chơi ra mắt, lúc đó sẽ hoạt động.","ok":"OK","soonCount":"{soon} chưa phát hành"},"indonesian":{"addAll":"Tambah semua ({n})","nothing":"Semua sudah ditambahkan","stop":"Hentikan","confirmTitle":"Tambahkan seluruh daftar keinginan?","confirmBody":"{n} game akan ditambahkan satu per satu. Masing-masing memakai satu unduhan dari kuota Hubcap-mu (sisa {left} hari ini).","confirmBodyNoQuota":"{n} game akan ditambahkan satu per satu. Masing-masing memakai satu unduhan dari kuota harian Hubcap-mu.","progress":"Menambahkan {name}…","done":"Selesai: {ok} ditambahkan, {fail} gagal (misalnya belum tersedia di Hubcap).","stopped":"Dihentikan: {ok} ditambahkan.","quota":"Kuota harian habis: {ok} ditambahkan, coba sisanya besok.","notReleased":"Belum rilis","notReleasedTitle":"Game belum rilis","notReleasedBody":"Game ini belum rilis, jadi Hubcap belum punya file-nya dan menambahkannya belum bisa untuk saat ini. Coba lagi saat game rilis: seharusnya berhasil.","ok":"OK","soonCount":"{soon} belum rilis"}};
function wt(key,vars){
  let value=(WL_STRINGS[lang()]||{})[key];
  if(value==null)value=WL_STRINGS.english[key]||key;
  if(vars)for(const name of Object.keys(vars))value=value.split("{"+name+"}").join(vars[name]);
  return value;
}

const Wishlist=(()=>{
  const ROW_BTN="hubcap-wl-btn",BAR_ID="hubcap-wl-bar",STYLE_ID="hubcap-wl-style";
  const state={path:"",ids:null,added:new Set(),busy:new Set(),running:false,stop:false,names:{},soon:new Set(),known:new Set()};

  const css=`
.${ROW_BTN}{display:inline-flex;align-items:center;gap:6px;height:30px;padding:0 12px;margin:0 0 6px;border:none;border-radius:2px;cursor:pointer;
  font:13px "Motiva Sans",Arial,sans-serif;color:#67c1f5;background:rgba(103,193,245,.2);white-space:nowrap}
.${ROW_BTN}:hover{color:#fff;background:linear-gradient(-60deg,#417a9b 5%,#67c1f5 95%)}
.${ROW_BTN}[data-busy]{opacity:.65;cursor:default}
#${BAR_ID}{display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin:0 0 14px;padding:12px 14px;border-radius:3px;
  background:rgba(0,0,0,.25);font:14px "Motiva Sans",Arial,sans-serif;color:#c6d4df}
#${BAR_ID} button{height:34px;padding:0 16px;border:none;border-radius:2px;cursor:pointer;font:14px "Motiva Sans",Arial,sans-serif}
#${BAR_ID} .hubcap-go{color:#d2efa9;background:linear-gradient(to right,#75b022 5%,#588a1b 95%)}
#${BAR_ID} .hubcap-go[disabled]{opacity:.5;cursor:default}
#${BAR_ID} .hubcap-stop{color:#fff;background:#3d4450}
#${BAR_ID} .hubcap-status{flex:1 1 220px;min-width:0;color:#8f98a0}`;

  const ensureStyle=()=>{
    if(document.getElementById(STYLE_ID))return;
    const style=document.createElement("style");style.id=STYLE_ID;style.textContent=css;document.head.appendChild(style);
  };

  // ---- data ----
  const loadAdded=async()=>{
    try{const res=JSON.parse(await listAddedGames());if(res.success)state.added=new Set((Array.isArray(res.apps)?res.apps:[]).map(String))}catch(err){}
  };
  const steamIdForPage=async()=>{
    const m=location.pathname.match(/^\/wishlist\/(profiles|id)\/([^/]+)/);
    if(!m)return null; // own wishlist without an id: handled by userdata
    if(m[1]==="profiles")return m[2];
    try{const res=JSON.parse(await resolveSteamId({vanity:decodeURIComponent(m[2])}));return res.success?res.steamId:null}catch(err){return null}
  };
  const loadIds=async()=>{
    const steamId=await steamIdForPage();
    if(steamId){
      const res=await fetch("https://api.steampowered.com/IWishlistService/GetWishlist/v1/?steamid="+steamId);
      const data=await res.json();
      const items=(data&&data.response&&data.response.items)||[];
      items.sort((a,b)=>(a.priority||0)-(b.priority||0));
      return items.map(i=>String(i.appid));
    }
    const res=await fetch("/dynamicstore/userdata/",{credentials:"include"});
    const data=await res.json();
    return (data.rgWishlist||[]).map(String);
  };
  // names (progress text) and release state (unreleased games get a clearer message)
  const loadInfo=async ids=>{
    const missing=ids.filter(id=>!state.known.has(id));
    for(let i=0;i<missing.length;i+=100){
      const chunk=missing.slice(i,i+100);
      try{
        const input={ids:chunk.map(id=>({appid:Number(id)})),context:{language:lang(),country_code:"US"},data_request:{include_release:true}};
        const res=await fetch("https://api.steampowered.com/IStoreBrowseService/GetItems/v1/?input_json="+encodeURIComponent(JSON.stringify(input)));
        const data=await res.json();
        for(const item of (data.response&&data.response.store_items)||[]){
          const id=String(item.appid||"");
          if(!id)continue;
          state.known.add(id);
          if(item.name)state.names[id]=item.name;
          if(item.release&&item.release.is_coming_soon)state.soon.add(id);
        }
      }catch(err){}
    }
  };
  const pending=()=>(state.ids||[]).filter(id=>!state.added.has(id)&&!owned.has(Number(id)));

  // ---- rows ----
  const rowAppId=row=>{const a=row.querySelector('a[href*="/app/"]');const m=a&&a.href.match(/\/app\/(\d+)/);return m?m[1]:null};
  // same wording and icons as the button on the game's store page
  const setLabel=(btn,text)=>{const label=btn.querySelector("span");if(label)label.textContent=text};
  const paintRowButton=(btn,id)=>{
    const added=state.added.has(id);
    btn.dataset.mode=added?"remove":"add";
    if(btn.dataset.busy)return;
    btn.querySelector("img").src=added?ICON_REMOVE:ICON_ADD;
    setLabel(btn,added?t("remove"):t("add"));
    btn.title="";
  };
  const addRowButton=row=>{
    const id=rowAppId(row);
    if(!id||owned.has(Number(id)))return;
    let btn=row.querySelector("."+ROW_BTN);
    if(btn&&btn.dataset.appid!==id){btn.remove();btn=null} // row recycled for another game
    if(btn){paintRowButton(btn,id);return}
    const link=row.querySelector('a[href*="/app/"]');
    const card=link&&link.parentElement;
    if(!card)return;
    const kids=[...card.children];
    const zone=kids.length>=2?kids[kids.length-2]:card; // purchase area, right before "added on"
    btn=document.createElement("button");
    btn.className=ROW_BTN;btn.dataset.appid=id;btn.type="button";
    const icon=document.createElement("img");icon.alt="";icon.style.cssText="width:14px;height:14px";
    btn.append(icon,document.createElement("span"));
    paintRowButton(btn,id);
    btn.addEventListener("click",e=>{e.preventDefault();e.stopPropagation();toggleOne(btn,id)});
    zone.insertBefore(btn,zone.firstChild);
  };
  const toggleOne=async(btn,id)=>{
    if(btn.dataset.busy||state.busy.has(id))return;
    const removing=state.added.has(id);
    btn.dataset.busy="1";state.busy.add(id);
    setLabel(btn,removing?t("removing"):t("adding"));
    try{
      const res=JSON.parse(await (removing?deleteGame:addGame)({app_id:Number(id)}));
      if(res.success){await loadAdded();refreshBar()}
      else{
        await loadInfo([id]);
        const soon=!removing&&isUnavailable(res.error)&&state.soon.has(id);
        setLabel(btn,soon?wt("notReleased"):friendly(res.error));
        btn.title=soon?wt("notReleasedBody"):(res.error||"");
        await new Promise(r=>setTimeout(r,soon?6000:4000));
      }
    }catch(err){setLabel(btn,friendly(err));await new Promise(r=>setTimeout(r,4000))}
    delete btn.dataset.busy;state.busy.delete(id);
    paintRowButton(btn,id);
  };
  const paintRows=()=>{for(const row of document.querySelectorAll("[data-index]"))addRowButton(row)};

  // ---- "add everything" bar ----
  const listRoot=()=>{
    const first=document.querySelector("[data-index]");
    if(!first)return null;
    let el=first.parentElement;
    while(el&&el!==document.body&&!(el.style&&el.style.position==="relative"&&el.style.height))el=el.parentElement;
    return el&&el!==document.body?el.parentElement:null;
  };
  const bar=()=>document.getElementById(BAR_ID);
  const setStatus=text=>{const s=bar()&&bar().querySelector(".hubcap-status");if(s)s.textContent=text};
  const refreshBar=()=>{
    const b=bar();if(!b||state.running)return;
    const n=pending().length;
    const go=b.querySelector(".hubcap-go");
    go.textContent=n?wt("addAll",{n}):wt("nothing");
    go.disabled=!n;
  };
  const ensureBar=()=>{
    if(bar()||!state.ids)return;
    const root=listRoot();
    if(!root||!root.parentElement)return;
    const b=document.createElement("div");b.id=BAR_ID;
    const go=document.createElement("button");go.className="hubcap-go";go.type="button";
    const stop=document.createElement("button");stop.className="hubcap-stop";stop.type="button";stop.textContent=wt("stop");stop.style.display="none";
    const status=document.createElement("div");status.className="hubcap-status";
    go.addEventListener("click",()=>askAll());
    stop.addEventListener("click",()=>{state.stop=true;stop.disabled=true});
    b.append(go,stop,status);
    root.parentElement.insertBefore(b,root);
    refreshBar();
  };
  const askAll=async()=>{
    const ids=pending();
    if(!ids.length||state.running)return;
    let left=null;
    try{const u=JSON.parse(await getUsage());if(u.success&&u.dailyLimit!=null)left=Math.max(0,Number(u.dailyLimit)-Number(u.dailyUsage||0))}catch(err){}
    const body=wt(left==null?"confirmBodyNoQuota":"confirmBody",{n:ids.length,left});
    confirmDialog(wt("confirmTitle"),body,()=>addAll(ids));
  };
  const addAll=async ids=>{
    state.running=true;state.stop=false;
    const b=bar(),go=b.querySelector(".hubcap-go"),stop=b.querySelector(".hubcap-stop");
    go.disabled=true;stop.style.display="";stop.disabled=false;
    await loadInfo(ids);
    let ok=0,fail=0,soon=0,quota=false;
    for(let i=0;i<ids.length&&!state.stop;i++){
      const id=ids[i];
      if(state.added.has(id))continue;
      go.textContent=`${i+1} / ${ids.length}`;
      setStatus(wt("progress",{name:state.names[id]||id}));
      state.busy.add(id);
      try{
        const res=JSON.parse(await addGame({app_id:Number(id)}));
        if(res.success){ok++;for(const a of (res.apps&&res.apps.length?res.apps:[id]))state.added.add(String(a))}
        else if(isUnavailable(res.error)&&state.soon.has(id))soon++;
        else{fail++;if(friendly(res.error)===t("errQuota")){quota=true;state.busy.delete(id);break}}
      }catch(err){fail++}
      state.busy.delete(id);
      paintRows();
    }
    const stopped=state.stop;
    state.running=false;stop.style.display="none";
    await loadAdded();
    paintRows();refreshBar();
    let summary=wt("done",{ok,fail});
    if(soon)summary=summary.replace(/[.。]\s*$/,"")+" · "+wt("soonCount",{soon});
    if(!fail)summary=summary.replace(/\s*[（(][^）)]*[）)]/,""); // the "why it failed" hint only matters when something failed
    setStatus(quota?wt("quota",{ok}):stopped?wt("stopped",{ok}):summary);
  };

  // ---- page lifecycle ----
  let ticking=false;
  const tick=async()=>{
    if(ticking)return;
    ticking=true;
    try{await step()}finally{ticking=false}
  };
  const step=async()=>{
    if(!/^\/wishlist(\/|$)/.test(location.pathname)){state.path="";return}
    ensureStyle();
    if(state.path!==location.pathname){
      state.path=location.pathname;state.ids=null;
      bar()&&bar().remove();
      await loadAdded();
      if(!owned.size)await loadOwned();
      try{state.ids=await loadIds()}catch(err){state.ids=[];console.warn("[Hubcap] wishlist",err)}
    }
    paintRows();
    ensureBar();
  };
  return {tick};
})();
setInterval(()=>{Wishlist.tick().catch(err=>console.warn("[Hubcap] wishlist",err))},1000);
// ==== end hubcap wishlist ====
exports.default=async function(){try{await run()}catch(err){console.error("[Hubcap]",err)}};
Object.defineProperty(exports,"__esModule",{value:!0});return exports}({},window.MILLENNIUM_API)};function ExecutePluginModule(){let e=window.MILLENNIUM_PLUGIN_SETTINGS_STORE[pluginName];e.OnPluginConfigChange=function(n,t,o){n in e.settingsStore&&(e.ignoreProxyFlag=!0,e.settingsStore[n]=o,e.ignoreProxyFlag=!1)},MILLENNIUM_BACKEND_IPC.postMessage(0,{pluginName:pluginName,methodName:"__builtins__.__millennium_plugin_settings_parser__"}).then(async n=>{"string"==typeof n.returnValue&&(e.ignoreProxyFlag=!0,e.settingsStore=e.DefinePluginSetting(Object.fromEntries(JSON.parse(atob(n.returnValue)).map(e=>[e.functionName,e]))),e.ignoreProxyFlag=!1);let t=PluginEntryPointMain();Object.assign(window.PLUGIN_LIST[pluginName],{...t,__millennium_internal_plugin_name_do_not_use_or_change__:pluginName});let o=await t.default();var a;o&&(a=o)&&void 0!==a.title&&void 0!==a.icon&&void 0!==a.content?window.MILLENNIUM_SIDEBAR_NAVIGATION_PANELS[pluginName]=o:console.warn(`Plugin ${pluginName} does not contain proper SidebarNavigation props and therefor can't be mounted by Millennium. Please ensure it has a title, icon, and content.`)})}ExecutePluginModule();