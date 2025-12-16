// Завдання 1

// "Порівняння кількох промісів"


// Ви маєте набір функцій, які повертають проміси з випадковими затримками. Ваше завдання — виконати всі
//  проміси одночасно за допомогою Promise.all і обробити результати.


// Створіть функцію delayedPromise, яка приймає значення і затримку (у мілісекундах) і
//  повертає проміс, який
//  вирішується з заданим значенням після затримки.
// Створіть масив з 5 промісів, використовуючи функцію delayedPromise, із різними значеннями та
//  затримками.
// Використайте Promise.all, щоб одночасно виконати всі проміси з масиву.
// Обробіть результати вирішення промісів та виведіть їх у консоль.

function delayedPromise(value, delay) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(value)
        }, delay)
    })
}

const promises = [
    delayedPromise('Promise 1', 1000),
    delayedPromise('Promise 2', 700),
    delayedPromise('Promise 3', 500),
    delayedPromise('Promise 4', 1500),
    delayedPromise('Promise 5', 1200)
]

Promise.all(promises)
    .then(result => {
        console.log('Успішно виконано')
        console.log(result)
    })

    .catch(error => {console.log('Error')})




// Завдання 2

// "Змагання промісів"
    
    
// Ви маєте набір функцій, які повертають проміси з випадковими затримками. Ваше завдання — виконати
//  всі проміси одночасно за допомогою Promise.race і отримати результат найшвидшого проміса.
    

// Створіть функцію randomDelay, яка приймає значення і повертає проміс з випадковою затримкою
//  (від 1000 до 5000 мілісекунд).
// Створіть масив з 5 промісів, використовуючи функцію randomDelay, із різними значеннями.
 // Використайте Promise.race, щоб виконати всі проміси з масиву і отримати результат найшвидшого
//  проміса.
// Обробіть результат найшвидшого проміса та виведіть його у консоль. 

function randomDelay(value) {
    const delay = Math.floor(Math.random() * (5000 - 1000 + 1)) + 1000
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(`${value}, затримка: ${delay} мс`)
        }, delay)
    })
}

const promises2 = [
    randomDelay('Promise1'),
    randomDelay('Promise2'),
    randomDelay('Promise3'),
    randomDelay('Promise4'),
    randomDelay('Promise5'),
]

Promise.race(promises2)
    .then(result => {
        console.log('найшвидший проміс:')
        console.log(result)
    })
    .catch(error => {console.log(error)})