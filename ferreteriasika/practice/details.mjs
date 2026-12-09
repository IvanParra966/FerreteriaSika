import { products } from "./products.mjs"
import { formatPrice } from "./prices.mjs"
console.log(products)


products.forEach((p) => {
    console.log(`
        ${p.name}
        Categoria: ${p.category}
        Precio: ${formatPrice(p.price)}
        Stock: ${p.stock}
        Destacado: ${p.featured ? "Sí" : "No"}
        `)
    
});

