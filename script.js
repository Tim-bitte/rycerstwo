
const points = [
    {
        text: "Rycerstwo wykształciło się w monarchiach tworzonych przez ludy germańskie na gruzach Cesarstwa Zachodniorzymskiego. Było związane z przemianami w organizacji wojska i z powstaniem systemu lennego."
    },
    {
        text: "Początkowo każdy wolny człowiek był zobowiązany do służby wojskowej w ramach pospolitego ruszenia (głównie piechota).Od VIII w. coraz większe znaczenie zaczęła mieć ciężkozbrojna jazda (konnicy), która lepiej sprawdzała się w bitwach.Rycerstwo to warstwa konnych wojowników utrzymujących się z nadanego im lenna."
    },
    {
        text: "Jak wykształciła się warstwa rycerska?Utrzymanie konia i uzbrojenia było bardzo kosztowne.Trening bojowy wymagał dużo czasu.Nie można było łączyć służby wojskowej z pracą na roli.Dlatego na służbę konną mogli sobie pozwolić tylko nieliczni – z nich wykształciła się warstwa rycerska."
    },
    {
        text: "Spadała liczba ludzi zobowiązanych do służby wojskowej.Państwa powstałe w Europie Zachodniej po 476 r. były słabe.Monarchowie nie mieli środków na utrzymanie wojsk własnych ani najemnych.Władcy (m.in. z dynastii Karolingów) zaczęli wykorzystywać umowy komendacyjne do tworzenia organizacji wojskowej."
    },
    {
        text:"Feudalizm (system lenny) to system oparty na osobistej więzi między seniorem a wasalem.Był podstawową formą organizacji wyższych warstw społeczeństwa od IX w.Opierał się na wzajemnych zobowiązaniach: wierności i służbie w zamian za lenno."
    },
    {
        text:"Senior – pan, któremu składano hołd lenny.Wasal (lennik) – osoba, która oddawała się pod opiekę seniora, składała mu hołd i zobowiązywała się do:wierności,służby radą,zbrojnego stawienia się na wezwanie (consilium et auxilium – „rada i pomoc”).W zamian otrzymywał lenno."
    },
    {
        text:" Lenno (łac. feudum) to nadawana przez seniora wasalowi ziemia (tzw. własność użytkowa), która stanowiła podstawę ekonomiczną pozwalającą wasalowi na pełnienie kosztownej służby wojskowej i była uroczyście przekazywana przez wręczenie symbolu władzy podczas ceremonii inwestytury."
    },
    {
        text:"Hołd lenny był uroczystym aktem osobistego poddania, podczas którego klęczący wasal wkładał dłonie w dłonie seniora i składał przysięgę wierności pieczętowaną pocałunkiem pokoju, natomiast inwestytura stanowiła formalne przekazanie praw do ziemi poprzez wręczenie wasalowi przedmiotu symbolizującego władzę, jak włócznia czy chorągiew."
    },
    {
        text:" Umowa komendacyjna stanowiła fundament rodzącego się feudalizmu, polegając na dobrowolnym oddaniu się osoby słabszej pod opiekę możniejszego seniora w zamian za dożywotnią ochronę i utrzymanie, co w efekcie przekształciło dawne więzi rodowe w sformalizowany system zależności wasalnych."
    },
    {
        text:"Drabina feudalna stanowiła wielostopniową strukturę hierarchicznych zależności, na której szczycie stał król jako suzeren (najwyższy senior), nadający ziemię wielkim możnowładcom, którzy stając się wasalami króla, pełnili jednocześnie funkcję seniorów wobec własnych rycerzy, tworząc w ten sposób rozbudowany i skomplikowany łańcuch powiązań lennnych."
    },
    {
        text:" Zasada „wasal mojego wasala nie jest moim wasalem”, dominująca w kontynentalnej Europie (np. we Francji), ograniczała władzę króla jako suzerena, który mógł wydawać polecenia jedynie swoim bezpośrednim lennikom, podczas gdy w Anglii po 1066 roku Wilhelm Zdobywca wprowadził model pełnej podległości koronie, natomiast w Polsce wykształcił się system bez pośredniej drabiny feudalnej, w którym całe rycerstwo podlegało bezpośrednio władcy."
    },
    {
        text:"Feudał jako pan gruntowy sprawował własność zwierzchnią nad ziemią, a dzięki nadawanym przez monarchę immunitetom uzyskiwał szerokie uprawnienia władcze, w tym zwolnienie swoich dóbr z danin i podatków (immunitet ekonomiczny) oraz wyłączne prawo do sądzenia ludności zamieszkującej jego włości (immunitet sądowy)."
    },
    {
        text:"System lenny organizował hierarchię wyższych warstw społeczeństwa, w tym wpływowe duchowieństwo, opierając się na ścisłym rozwarstwieniu, w którym na szczycie stał suzeren, a poniżej niego wasale wyższego stopnia (magnateria), rycerstwo oraz pozbawiona przywilejów lennnych ludność zależna, przy czym status społeczny i przynależność do danej grupy miały charakter dziedziczny i niemal niezmienny."
    },
    {
        text:"Opat, jako najwyższy przełożony klasztoru, sprawował nie tylko władzę duchową nad mnichami, ale pełnił także funkcję potężnego feudała zarządzającego dobrami ziemskimi opactwa, co plasowało go w uprzywilejowanej, najwyższej warstwie społeczeństwa feudalnego, gdzie jako bezpośredni wasal króla lub możnowładcy uczestniczył w systemie lennym na równi z rycerstwem i magnaterią."
    },
    {
        text:" System feudalny opierał się na podziale prawa do ziemi między pana gruntowego, posiadającego własność zwierzchnią (dominium directum), a chłopa dysponującego własnością użytkową (dominium utile), za co ten ostatni zobowiązany był do świadczenia renty feudalnej w formie produktów rolnych (renta w naturze), darmowej pracy na roli pana (renta odrobkowa, czyli pańszczyzna) lub opłat pieniężnych (czynsz)."
    },
    {
        text:"Po upadku Cesarstwa Zachodniorzymskiego struktura agrarna opierała się na koegzystencji wielkich latyfundiów wykorzystujących pracę niewolną oraz drobnych gospodarstw wolnych kmieci, jednak od VII wieku proces ten uległ radykalnej zmianie wskutek postępującego ubożenia wolnej ludności rolniczej, która szukając ochrony przed wojnami i głodem u możnych protektorów, dobrowolnie lub przymusowo oddawała się w osobistą i gruntową zależność, co ostatecznie doprowadziło do wykształcenia się instytucji poddaństwa."
    },
    {
        text:"Ciężkozbrojna jazda stanowiła fundament średniowiecznej potęgi militarnej i kluczową siłę rozstrzygającą na polu bitwy, dysponując specjalistycznym wyposażeniem w postaci potężnego konia bojowego, zaawansowanego uzbrojenia ochronnego (takiego jak kolczuga, a później zbroja płytowa) oraz niszczycielskiej broni ofensywnej (głównie włóczni lub kopii), zaś dopełnieniem rynsztunku rycerza była chorągiew pełniąca funkcję godła oddziału i widocznego symbolu posiadanego lenna."
    },
    {
        text:"Rycina przedstawia symboliczną ceremonię hołdu lennego, podczas której klęczący rycerz wykonuje gest poddaństwa wobec swojego seniora, uznając jego zwierzchność i wchodząc w osobistą relację wasalną, co zostaje przypieczętowane aktem inwestytury, czyli uroczystym wręczeniem przedmiotu symbolizującego nadanie ziemi, na przykład włóczni lub chorągwi. "
    },
    {
        text:" Kryzys systemu feudalnego, który nastąpił u schyłku średniowiecza, był efektem splotu głębokich przemian gospodarczych i militarnych, w tym dynamicznego rozwoju gospodarki towarowo-pieniężnej wypierającej nadania ziemskie na rzecz żołdu, upowszechnienia się niszczycielskiej broni palnej odbierającej ciężkozbrojnemu rycerstwu prymat na polu bitwy oraz katastrofalnych skutków epidemii dżumy, która drastycznie ograniczając liczbę rąk do pracy, wymusiła zmianę statusu ekonomicznego chłopstwa i doprowadziła do upadku tradycyjnych więzi poddańczych."
    },
    {
        text:"Średniowieczny system feudalny był złożoną strukturą społeczno-polityczną, która wykształciła się w odpowiedzi na osłabienie centralnej władzy monarszej oraz brak środków na utrzymanie stałych armii, co doprowadziło do powstania uprzywilejowanej warstwy rycerskiej – konnych wojowników utrzymujących się z nadanego im lenna. Fundamentem tego ustroju stała się hierarchiczna drabina feudalna oparta na osobistych więziach wierności między seniorem a wasalem oraz wyraźne rozwarstwienie społeczne, w którym posiadanie ziemi stanowiło jedyną podstawę władzy, prestiżu i pozycji politycznej, a całe społeczeństwo funkcjonowało w skomplikowanej sieci wzajemnych zobowiązań, służby wojskowej i zależności poddańczych. Dziękuję za uwagę! "
    }
];

const box = document.getElementById("infoBox");
const title = document.getElementById("infoTitle");
const text = document.getElementById("infoText");

function showPoint(index) {
    title.textContent = points[index].title;
    text.textContent = points[index].text;

    box.classList.remove("show");
    void box.offsetWidth; 
    box.classList.add("show");
}
