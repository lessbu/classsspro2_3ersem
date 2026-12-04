let opcion;

do {
  opcion = prompt(
    "GIMNASIO\n" +
    "1. Calcular IMC\n" +
    "2. Ver rutina\n" +
    "3. Registrar peso\n" +
    "4. Salir\n\n" +
    "Elige una opción:"
  );

  switch (opcion) {
    case "1": {
      const peso = Number(prompt("Ingresa tu peso en kg:"));
      const altura = Number(prompt("Ingresa tu altura en metros:"));

      if (peso > 0 && altura > 0) {
        const imc = peso / (altura * altura);
        alert(`Tu IMC es ${imc.toFixed(2)}. Es una referencia general.`);
      } else {
        alert("Ingresa un peso y una altura válidos.");
      }
      break;
    }

    case "2":
      alert(
        "Rutina de ejemplo:\n" +
        "• Calentamiento: 5 minutos\n" +
        "• Sentadillas: 3 series de 10\n" +
        "• Flexiones: 3 series de 8\n" +
        "• Estiramientos: 5 minutos"
      );
      break;

    case "3": {
      const peso = Number(prompt("Ingresa tu peso en kg:"));

      if (peso > 0) {
        const registros = JSON.parse(localStorage.getItem("pesos") || "[]");
        registros.push(`${peso} kg`);
        localStorage.setItem("pesos", JSON.stringify(registros));
        alert("Peso registrado.");
      } else {
        alert("Ingresa un peso válido.");
      }
      break;
    }

    case "4":
      alert("¡Hasta luego!");
      break;

    default:
      alert("Opción no válida. Elige del 1 al 4.");
  }
} while (opcion !== "4");