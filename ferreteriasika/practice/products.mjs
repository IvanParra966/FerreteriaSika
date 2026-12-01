//lista de categorias
export const category = ["Pintura", "Accesorios", "Automotor"];

export const products = [
  //Pinturas
  {
    id: 1,
    name: "PLAVICON ACRILICO INCOLORO 20 LTS",
    category: category[0],
    price: 222034,
    stock: 10,
    featured: true,
  },
  {
    id: 2,
    name: "PLAVICON ACRILICO INCOLORO 10 LTS",
    category: category[0],
    price: 116579,
    stock: 2,
    featured: false,
  },
  {
    id: 3,
    name: "FD PISO DEPORTIVO Y CHAPA AMARILLO 20LTS",
    category: category[0],
    price: 92402.27,
    stock: 5,
    featured: false,
  },
  {
    id: 4,
    name: "FD PISO DEPORTIVO Y CHAPA AMARILLO 1LTS",
    category: category[0],
    price: 5563.8,
    stock: 0,
    featured: false,
  },
  {
    id: 5,
    name: "FD PISO DEPORTIVO Y CHAPA AMARILLO 20LTS",
    category: category[0],
    price: 3802.11,
    stock: 0,
    featured: false,
  },

  //Accesorios
  {
    id: 6,
    name: "NORTON LIJA AL AGUA 2000",
    category: category[1],
    price: 885.43,
    stock: 960,
    featured: true,
  },
  {
    id: 7,
    name: "NORTON LIJA AL AGUA 600",
    category: category[1],
    price: 501.94,
    stock: 600,
    featured: false,
  },
  {
    id: 8,
    name: "LLANA ACERO LISO 848-3 120X350",
    category: category[1],
    price: 11612.04,
    stock: 63,
    featured: false,
  },
  {
    id: 9,
    name: "NORTON DISCO 8 PERF. 80",
    category: category[1],
    price: 361.13,
    stock: 5,
    featured: false,
  },
  {
    id: 10,
    name: "MINI RODILLO LANA 2012 5 CM",
    category: category[1],
    price: 2181.66,
    stock: 0,
    featured: false,
  },

  // Automotor
  {
    id: 11,
    name: "PASTA DE PULIR FINA ZEOCAR X1KG",
    category: category[2],
    price: 15609.39,
    stock: 2,
    featured: true,
  },
  {
    id: 12,
    name: "AUTOCERA COLORIN - 0.9 - LITROS",
    category: category[2],
    price: 7022,
    stock: 7,
    featured: false,
  },
  {
    id: 13,
    name: "MMB DESOXIDANTE FOSFATIZANTE 1LTS",
    category: category[2],
    price: 9285.5,
    stock: 6,
    featured: false,
  },
  {
    id: 14,
    name: "AUTOPOLISH LIMPIADOR SILICONADO 0.5LTS",
    category: category[2],
    price: 2795,
    stock: 96,
    featured: false,
  },
  {
    id: 15,
    name: "MMB PROTE ACUOSO CARTUCHO NEGRO 1LTS",
    category: category[2],
    price: 11388,
    stock: 0,
    featured: false,
  },
];

//cuantos productos tengo
console.log(`Tengo ${products.length} productos.`);
//cuantas categorias tengo
console.log(`Tengo ${category.length} categorias.`);
//muestro todos los producots
products.forEach((p) => {
  console.log(`
        ------------------------------------------------------------
        Producto: ${p.name}
        Categoria: ${p.category}
        Precio: $${p.price}
        Stock: ${p.stock}
        Destacado: ${p.featured ? "Sí" : "No"}
        ------------------------------------------------------------
        `);
});
