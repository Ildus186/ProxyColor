export function updateColorDisplay(colorName, isActive) {
  const display = document.getElementById('colorDisplay');
  const status = document.getElementById('status');
  
  if (isActive) {
    display.style.backgroundColor = colorName;
    status.textContent = `Активный цвет: ${colorName}`;
    console.log(`Цвет изменен на: ${colorName}`);
  } else {
    console.log(`Цвет ${colorName} деактивирован`);
  }
}