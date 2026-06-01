let agregarPelicula = document.querySelector('.agregar')
let peliculas = document.querySelector('.peliculas')
let contador = document.querySelector('.contador')
let input = document.querySelector('.nuevaPeli')
let votar = document.querySelector('.votar')
let contador3=0
let contador2=1

agregarPelicula.addEventListener('click', (event) => {
    if (input.value == '') {
        alert('Tiene que escribir una pelicula')
    } else {
        let divnuevo = document.createElement('div')
        divnuevo.setAttribute('id', `${contador2}`)
        let titulo = document.createElement('h6')
        titulo.textContent = input.value
        let votos = document.createElement('p')
        votos.textContent='Votos: '
        let span=document.createElement('span')
        span.setAttribute('class','contador')
        span.setAttribute('id', `${contador2}`)
        span.textContent=0
        votos.append(span)
        let botonVotar = document.createElement('button')
        botonVotar.setAttribute('class', 'votar')
        botonVotar.setAttribute('id', `${contador2}`)
        botonVotar.textContent = 'Votar'
        let botonEliminar = document.createElement('button')
        botonEliminar.setAttribute('class', 'eliminar')
        botonEliminar.setAttribute('id', `${contador2}`)
        botonEliminar.textContent = 'Eliminar'
        divnuevo.append(titulo)
        divnuevo.append(votos)
        divnuevo.append(botonVotar)
        divnuevo.append(botonEliminar)
        peliculas.append(divnuevo)
        contador2++
        input.value=''
    }
})




// peliculas.addEventListener('click', (event)=>{
//     if(event.target.classList.contains('votar')){
//         let contador=document.querySelectorAll('.contador')
//         contador.forEach(item=>{
//             if(item.id==event.target.id){
//                 item.textContent+=1
//             }
//         })
//     }else if(event.target.classList.contains('eliminar')){
//         let eliminarPeli=document.querySelectorAll('div')
//         eliminarPeli.forEach(peli=>{
//             if(peli.id==event.target.id){
//                 peli.remove()
//             }
//         })
//     }
// })