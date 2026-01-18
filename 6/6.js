// tablica samochodów
let auta = [
    {
        rok: 2020,
        przebieg: 80000,
        cena_wyjsciowa: 25000,
        cena_koncowa: 25000
    },
    {
        rok: 2018,
        przebieg: 120000,
        cena_wyjsciowa: 18000,
        cena_koncowa: 18000
    },
    {
        rok: 2022,
        przebieg: 30000,
        cena_wyjsciowa: 32000,
        cena_koncowa: 32000
    }
];

// nagłówek tabeli
let tabela = document.getElementById("tabela");

tabela.innerHTML =
    "<tr>" +
    "<th>Rok</th>" +
    "<th>Przebieg</th>" +
    "<th>Cena wyjściowa</th>" +
    "<th>Cena końcowa</th>" +
    "</tr>";

// wiersze
for (let i = 0; i < auta.length; i++) {
    tabela.innerHTML +=
        "<tr>" +
        "<td>" + auta[i].rok + "</td>" +
        "<td>" + auta[i].przebieg + "</td>" +
        "<td>" + auta[i].cena_wyjsciowa + "</td>" +
        "<td>" + auta[i].cena_koncowa + "</td>" +
        "</tr>";
}
