import { products } from "./products.mjs"

console.log(products)


products.forEach((p) => {
    console.log(`
        ${p.name},
        Categoria: ${p.category},
        Precio: $${p.price},
        Stock: ${p.stock},
        Destacado: ${p.featured ? "Sí" : "No"}
        `)
    
});

