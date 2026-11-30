// Pinturas

export const plaviconAcrilico20L = {
    id: 1,
    name: "PLAVICON ACRILICO INCOLORO 20 LTS",
    category: "Pintura",
    price: 222034,
    stock: 10,
    featured: true,
};

export const plaviconAcrilico10L = {
    id: 2,
    name: "PLAVICON ACRILICO INCOLORO 10 LTS",
    category: "Pintura",
    price: 116579,
    stock: 2,
    featured: false,
};

export const pisoDeportivoAmarillo20L = {
    id: 3,
    name: "FD PISO DEPORTIVO Y CHAPA AMARILLO 20LTS",
    category: "Pintura",
    price: 92402.27,
    stock: 5,
    featured: false,
};

export const pisoDeportivoAmarillo1L = {
    id: 4,
    name: "FD PISO DEPORTIVO Y CHAPA AMARILLO 1LTS",
    category: "Pintura",
    price: 5563.80,
    stock: 0,
    featured: false,
};

export const pisoDeportivoAmarillo20LAlternativo = {
    id: 5,
    name: "FD PISO DEPORTIVO Y CHAPA AMARILLO 20LTS",
    category: "Pintura",
    price: 3802.11,
    stock: 0,
    featured: false,
};

// Accesorios

export const nortonLija2000 = {
    id: 6,
    name: "NORTON LIJA AL AGUA 2000",
    category: "Accesorios",
    price: 885.43,
    stock: 960,
    featured: true,
};

export const nortonLija600 = {
    id: 7,
    name: "NORTON LIJA AL AGUA 600",
    category: "Accesorios",
    price: 501.94,
    stock: 600,
    featured: false,
};

export const llanaAceroLiso = {
    id: 8,
    name: "LLANA ACERO LISO 848-3 120X350",
    category: "Accesorios",
    price: 11612.04,
    stock: 63,
    featured: false,
};

export const nortonDisco80 = {
    id: 9,
    name: "NORTON DISCO 8 PERF. 80",
    category: "Accesorios",
    price: 361.13,
    stock: 5,
    featured: false,
};

export const miniRodilloLana = {
    id: 10,
    name: "MINI RODILLO LANA 2012 5 CM",
    category: "Accesorios",
    price: 2181.66,
    stock: 0,
    featured: false,
};

// Automotor

export const pastaPulirZeocar = {
    id: 11,
    name: "PASTA DE PULIR FINA ZEOCAR X1KG",
    category: "Automotor",
    price: 15609.39,
    stock: 2,
    featured: true,
};

export const autoceraColorin = {
    id: 12,
    name: "AUTOCERA COLORIN - 0.9 - LITROS",
    category: "Automotor",
    price: 7022,
    stock: 7,
    featured: false,
};

export const desoxidanteFosfatizante = {
    id: 13,
    name: "MMB DESOXIDANTE FOSFATIZANTE 1LTS",
    category: "Automotor",
    price: 9285.50,
    stock: 6,
    featured: false,
};

export const autopolishLimpiador = {
    id: 14,
    name: "AUTOPOLISH LIMPIADOR SILICONADO 0.5LTS",
    category: "Automotor",
    price: 2795,
    stock: 96,
    featured: false,
};

export const protectorAcuosoNegro = {
    id: 15,
    name: "MMB PROTE ACUOSO CARTUCHO NEGRO 1LTS",
    category: "Automotor",
    price: 11388,
    stock: 0,
    featured: false,
};

//asi se acceden a los prodcutos cuando los importes a details ameo
console.log(`
    productos cargados
    ${protectorAcuosoNegro.id},
    ${protectorAcuosoNegro.name},
    ${protectorAcuosoNegro.category},
    ${protectorAcuosoNegro.price},
    ${protectorAcuosoNegro.stock},
    ${protectorAcuosoNegro.featured}
`)
console.log(`
    productos cargados
    ${autopolishLimpiador.id},
    ${autopolishLimpiador.name},
    ${autopolishLimpiador.category},
    ${autopolishLimpiador.price},
    ${autopolishLimpiador.stock},
    ${autopolishLimpiador.featured}
`)
    `)
