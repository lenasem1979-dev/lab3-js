// ЗАВДАННЯ 1

// 1
function showText(text, size) {
    document.write(`<p style="font-size:${size}px">${text}</p>`);
}

// 2
function createTable(...rows) {
    let table = "<table border='1'>";
    for (let row of rows) {
        table += `<tr><td>${row}</td></tr>`;
    }
    table += "</table>";
    document.write(table);
}

// 3
function createHeaders(N) {
    for (let i = 1; i <= N; i++) {
        document.write(`<h2>Header${i}</h2>`);
    }
}

// 4
function someFunction(...args) {
    let sum = 0;
    let sentence = "";

    for (let item of args) {
        if (typeof item === "number") {
            sum += item;
        } else {
            sentence += item + " ";
        }
    }

    console.log("sum =", sum);
    console.log(sentence);
}

// ЗАВДАННЯ 2

function showDate() {
    let now = new Date();

    let days = ["неділя","понеділок","вівторок","середа","четвер","п’ятниця","субота"];
    let months = ["січня","лютого","березня","квітня","травня","червня","липня","серпня","вересня","жовтня","листопада","грудня"];

    let text = `
    Дата: ${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()} року <br>
    День тижня: ${days[now.getDay()]} <br>
    Час: ${now.getHours()}:${now.getMinutes()}
    `;

    document.getElementById("currentDate").innerHTML = text;
}

// 2
function checkDate() {
    let input = document.getElementById("inputDate").value;

    let parts = input.split(/[./-]/);
    let userDate = new Date(parts[2], parts[1]-1, parts[0]);

    let today = new Date();

    let diff = Math.floor((today - userDate) / (1000 * 60 * 60 * 24));

    let result = "";

    if (diff === 0) result = "Сьогодні";
    else if (diff === 1) result = "Вчора";
    else if (diff >= 2 && diff <= 6) result = diff + " дні тому";
    else if (diff === 7) result = "Тиждень тому";
    else if (diff >= 365) result = "Рік тому";
    else result = `${userDate.getFullYear()}.${userDate.getMonth()+1}.${userDate.getDate()}`;

    document.getElementById("resultDate").innerText = result;
}

// ЗАВДАННЯ 3

// 1
function findDates(text) {
    let regex = /\b\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])\b/g;
    return text.match(regex);
}

// 2
function toCamelCase(str) {
    return str.replace(/_([a-z])/g, (match, letter) => letter.toUpperCase());
}

// 3
function toSnakeCase(str) {
    return str.replace(/[A-Z]/g, letter => "_" + letter.toLowerCase());
}

// 4
function findHexColor(text) {
    let regex = /#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})\b/;
    let match = text.match(regex);
    return match ? match[0] : null;
}