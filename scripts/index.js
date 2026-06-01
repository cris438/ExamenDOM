let agregarPelicula = document.querySelector('.agregar')
let peliculas = document.querySelector('.peliculas')
let contador = document.querySelector('.contador')
let input = document.querySelector('.nuevaPeli')
let votar = document.querySelector('.votar')
let contador2 = 1
let arregloDePeliculas = []
let arreglo = []

let contador3 = 0

agregarPelicula.addEventListener('click', (event) => {
    if (input.value.trim() == '') {
        alert('Tiene que escribir una pelicula')
        input.value=''
    } else {
        let divnuevo = document.createElement('div')
        divnuevo.classList.add('bg-light')
        divnuevo.setAttribute('id', `${contador2}`)
        let titulo = document.createElement('h6')
        titulo.textContent = input.value
        let votos = document.createElement('p')
        votos.textContent = 'Votos: '
        let span = document.createElement('span')
        span.setAttribute('class', 'contador')
        span.setAttribute('id', `${contador2}`)
        span.textContent = 0
        votos.append(span)
        let botonVotar = document.createElement('button')
        botonVotar.setAttribute('class', 'votar btn btn-primary me-1')
        botonVotar.setAttribute('id', `${contador2}`)
        botonVotar.textContent = 'Votar'
        let botonEliminar = document.createElement('button')
        botonEliminar.setAttribute('class', 'eliminar btn btn-danger')
        botonEliminar.setAttribute('id', `${contador2}`)
        botonEliminar.textContent = 'Eliminar'
        divnuevo.append(titulo)
        divnuevo.append(votos)
        divnuevo.append(botonVotar)
        divnuevo.append(botonEliminar)
        peliculas.append(divnuevo)
        arregloDePeliculas.push({ id: contador2, nombre: input.value, votos: parseInt(span.textContent) })
        arreglo.push('pelicula')
        peliculaMasVotada()
        contador2++
        input.value = ''
    }
})

peliculas.addEventListener('click', (event) => {
    if (event.target.classList.contains('votar')) {
        let contador = document.querySelectorAll('.contador')
        contador.forEach(item => {
            if (item.id == event.target.id) {
                item.textContent = arregloDePeliculas[event.target.id - 1].votos += 1
            }
        })
        peliculaMasVotada()
    } else if (event.target.classList.contains('eliminar')) {
        let eliminarPeli = document.querySelectorAll('div')
        eliminarPeli.forEach(peli => {
            if (peli.id == event.target.id) {
                peli.remove()
                arreglo.pop()
                arregloDePeliculas[event.target.id - 1].votos = 0
            }
        })
        peliculaMasVotada()
    }
})
let peliculaMasVotada = () => {
    let ganador = document.querySelector('.masVotada')
    let mayor = 0
    let nombre = ''
    let bandera = false
    if (arreglo.length == 0) {
        ganador.textContent = 'No hay peliculas registradas'
    } else {

        arregloDePeliculas.forEach(item => {
            if (item.votos > mayor) {
                mayor = item.votos
                nombre = item.nombre
                bandera = false
            } else if (item.votos == mayor) {
                bandera = true
            }
        })
        if (bandera) {
            ganador.textContent = 'ninguno'
        } else {
            ganador.textContent = ` ${nombre} con ${mayor} votos`
        }
    }
}
