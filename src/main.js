//let one = document.querySelector('.one')
//
//let counter = 0
//setInterval(()=>{
//  counter += 1 
//  console.log(counter)
//  one.textContent = `Seconds Since Execution ${counter}`
//}, 1000)

/*Завдання "Таймер інтервалу": Створіть програму, яка виводить повідомлення кожну секунду за допомогою setInterval. Після 5 повідомлень зупиніть виконання інтервалу за допомогою clearInterval.
Завдання "Анімація елементів": Створіть кілька елементів на сторінці і реалізуйте просту анімацію, змінюючи їх розмір, положення чи стилі через певний інтервал за допомогою setInterval.
Завдання "Інтерактивна гра": Створіть просту інтерактивну гру, де гравець має натискати на елементи на сторінці протягом певного інтервалу часу, використовуючи setInterval. Реалізуйте лічильник очок та відслідковуйте кількість натисків гравця.
Завдання "Контроль часу": Створіть програму, яка дозволяє користувачу встановити певний час (у секундах) за допомогою введення з клавіатури. Потім використовуйте setTimeout або setInterval, щоб після встановленого часу */

let counter = 0
let logged = setInterval(() => {
  counter++
  console.log(counter)
  if (counter === 5) {
    clearInterval(logged)
  }
}, 1000)

let counter2 = 0
let icon = document.querySelector(".iconOnSite")
let iconAnimate = setInterval(() => {
  counter2 += 0.1
  icon.style.transform = `scale(${counter2})`
}, 1000)