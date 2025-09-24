/*const factorial = (numero) => {
    let resultado = 1
    for (let i = 1; i<= numero; i++){
        const siguiente = i+1
        console.log(i*siguiente)
        const producto = i*siguiente
        resultado = resultado * producto

    }
    return resultado
}
const fac = factorial(6)
console.log(fac)*/

const recetas = [
    {
        nombre: "pan",
        ingredientes: ["azucar", "harina", "agua"],
        precio: 45000,
        peso: 93.5


    },
    {
        nombre: "bandeja paisa",
        ingredientes: ["huevo", "chicharron", "arroz", "frijoles"],
        precio: 60000,
        peso: 8000.634


    }


]
recetas.forEach(function(receta){
    console.log(`
        nombre de la receta: ${receta.nombre}
        precio:  ${receta.precio}
        ingredientes: ${receta.ingredientes.forEach((ingredientes,i)=> `${i+1}:${ingredientes}\n`)}
    `)
})
