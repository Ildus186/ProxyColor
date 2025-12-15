import {updateColorDisplay} from "./updateColorDisplay.js";

const colorsState = {
  red: false,
  green: false,
  blue: false,
  yellow: false,
  brown: false
};


const colorSwitch = new Proxy(colorsState, {
  set(target, property, value) {

    if (!(property in target)) {
      console.warn(`Цвет "${property}" не существует`);
      return false;
    }
    
    if (typeof value !== 'boolean') {
      console.warn(`Значение для цвета должно быть true/false`);
      return false;
    }
    
    if (value === true) {

      for (const color in target) {
        if (color !== property) {
          target[color] = false;
        }
      }
    }
    
    target[property] = value;
    
    updateColorDisplay(property, value);
    
    return true;
  }
});


    document.getElementById('redBtn').addEventListener('click', () => {
      colorSwitch.red = true;
    });
    
    document.getElementById('greenBtn').addEventListener('click', () => {
      colorSwitch.green = true;
    });
    
    document.getElementById('blueBtn').addEventListener('click', () => {
      colorSwitch.blue = true;
    });

    document.getElementById('yellowBtn').addEventListener('click', () => {
      colorSwitch.yellow = true;
    });
    
    document.getElementById('brownBtn').addEventListener('click', () => {
      colorSwitch.brown = true;
    });

const discoBtn = document.getElementById('disco')
 

let intervals = {}; 
let discoMode = false

discoBtn.addEventListener('click', () => {
  if (!discoMode) {
    discoMode = true;
    discoBtn.textContent = 'Выключить диско'
    intervals.yellow = setInterval(() => colorSwitch.yellow = !colorSwitch.yellow, 500);
    intervals.red = setInterval(() => colorSwitch.red = !colorSwitch.red, 1000);
    intervals.blue = setInterval(() => colorSwitch.blue = !colorSwitch.blue, 1500);
    intervals.green = setInterval(() => colorSwitch.green = !colorSwitch.green, 2000);
    intervals.brown = setInterval(() => colorSwitch.brown = !colorSwitch.brown, 2500);
    
  } else {
    discoMode = false;
    discoBtn.textContent = 'Включить диско'

    for (const key in intervals) {
      clearInterval(intervals[key]);
    }
    
    intervals = {};
    
  }
});



