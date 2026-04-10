let desenhos = [
    "Taz Mania", "Caça Fantasma",
    "Tartarugas Ninjas", "Scooby Doo",
    "Apenas um Show"
]

const qtde = desenhos.length
console.log(`Minha lista tem ${qtde} desenhos`)

const desenhosExiste = desenhos.includes('Scooby Doo')
console.log(`O desenho Scooby Doo existe na lista? ${desenhosExiste}`)

desenhos.push('Bob Sponja')
console.log(`Lista atualizada ${desenhos}`)

desenhos.unshift('Clarencio')
console.log(`Lista atualizada ${desenhos}`)

desenhos.pop()
console.log(`Lista atualizada ${desenhos}`)

desenhos.shift()
console.log(`Lista atualizada ${desenhos}`)


desenhos.splice(3, 1)
console.log(`Lista atualizada ${desenhos}`)