// Inicializar Datepicker
const birthInput = document.getElementById("birthdate");

const picker = datepicker(birthInput, {
    formatter: (input, date) => {
        let day = date.getDate().toString().padStart(2, '0');
        let month = (date.getMonth() + 1).toString().padStart(2, '0');
        let year = date.getFullYear();
        input.value = `${day}/${month}/${year}`;
    },
    maxDate: new Date(),
});

// Luxon
const DateTime = luxon.DateTime;

document.getElementById("ageForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const result = document.getElementById("result");
    let birth = birthInput.value;

    if (birth === "") {
        result.innerHTML = "Por favor selecciona una fecha válida.";
        result.style.color = "red";
        return;
    }

    // Convertir fecha
    const [day, month, year] = birth.split("/");
    const birthdate = DateTime.fromObject({
        day: parseInt(day),
        month: parseInt(month),
        year: parseInt(year)
    });

    const today = DateTime.now();

    // Validación
    if (!birthdate.isValid || birthdate > today) {
        result.innerHTML = "La fecha ingresada no es válida.";
        result.style.color = "red";
        return;
    }

    // Diferencia exacta
    const diff = today.diff(birthdate, ["years", "months", "days"]).toObject();

    result.style.color = "#333";
    result.innerHTML = `
        Tienes:<br><br>
        <strong>${Math.floor(diff.years)}</strong> años<br>
        <strong>${Math.floor(diff.months)}</strong> meses<br>
        <strong>${Math.floor(diff.days)}</strong> días
    `;
});
