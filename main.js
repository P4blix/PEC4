// cuando hago CLICK en #boton. 
// LE TOGGLE .header__nav isActive

const menu = document.querySelector(`#boton`)
const headerNav = document.querySelector(`.header__nav`)
console.log(menu)
console.log(headerNav)

menu.addEventListener(`click`, (e)=>{
        headerNav.classList.toggle(`isActive`)

})

// cuando le hago CLICK en .container6__columna1__lunes.
// LE REMOVE .container6__columna1__lunes isPulsado
// LE ADD .container6__columna1__lunes isPulsado
// LE REMOVE .container6__columna2__img isAscendido
// LE ADD .container6__columna2__img isAscendido


const Pulsado = document.querySelectorAll(`.container6__columna1__ul`)
const imgAscendida = document.querySelectorAll(`.container6__columna2__expansion__img`)

console.log(Pulsado)
console.log(imgAscendida)



Pulsado.forEach((_,i)=>{
        Pulsado[i].addEventListener(`click`, (e)=>{
        Pulsado.forEach((_,k)=>{
                Pulsado[k].classList.remove(`isPulsado`) 
        })
       
        Pulsado[i].classList.add(`isPulsado`)

        imgAscendida.forEach((_,j)=>{
                imgAscendida[j].classList.remove(`isAscendido`)
                })
        imgAscendida[i].classList.add(`isAscendido`)
        })
})

// cuando le hago CLICK en .container6__columna1__lunes.
// LE REMOVE .container6__columna1__lunes isPulsado
// LE ADD .container6__columna1__lunes isPulsado
// LE REMOVE .container6__columna2__img isAscendido
// LE ADD .container6__columna2__img isAscendido


const Pulsado2 = document.querySelectorAll(`.container7__columna1__ul`)
const imgAscendida2 = document.querySelectorAll(`.container7__columna2__expansion__img`)

console.log(Pulsado2)
console.log(imgAscendida2)



Pulsado2.forEach((_,i)=>{
        Pulsado2[i].addEventListener(`click`, (e)=>{
        Pulsado2.forEach((_,k)=>{
                Pulsado2[k].classList.remove(`isPulsado`) 
        })
       
        Pulsado2[i].classList.add(`isPulsado`)

        imgAscendida2.forEach((_,j)=>{
                imgAscendida2[j].classList.remove(`isAscendido`)
                })
        imgAscendida2[i].classList.add(`isAscendido`)
        })
})
// cuando le hago CLICK en .container6__columna1__lunes.
// LE REMOVE .container6__columna1__lunes isPulsado
// LE ADD .container6__columna1__lunes isPulsado
// LE REMOVE .container6__columna2__img isAscendido
// LE ADD .container6__columna2__img isAscendido


const Pulsado3 = document.querySelectorAll(`.container8__columna1__ul`)
const imgAscendida3 = document.querySelectorAll(`.container8__columna2__expansion__img`)

console.log(Pulsado3)
console.log(imgAscendida3)



Pulsado3.forEach((_,i)=>{
        Pulsado3[i].addEventListener(`click`, (e)=>{
        Pulsado3.forEach((_,k)=>{
                Pulsado3[k].classList.remove(`isPulsado`) 
        })
       
        Pulsado3[i].classList.add(`isPulsado`)

        imgAscendida3.forEach((_,j)=>{
                imgAscendida3[j].classList.remove(`isAscendido`)
                })
        imgAscendida3[i].classList.add(`isAscendido`)
        })
})

