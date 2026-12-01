import { category, products,/*category*/ } from "./products.mjs"
//1
const productNames = products.map ((product) => product.name )
productNames.forEach((names) => {
  console.log(`${names}`);
});
//2
const productsStock = products.filter((product) => product.stock != 0);
console.log(`
        Tengo ${productsStock.length} con stock
        Estos son lo productos que tienen stock:
        `);
productsStock.forEach((p) => {
    console.log(`
        -----
        ${p.name}
        -----
    `);
});
//3
const productsFeatured = products.filter((product) => product.featured === true);
productsFeatured.forEach((p) => {
    console.log(`
        -----
        ${p.name}
        -----
    `);
});
//4
category.forEach((p) => {
    console.log(`${p}`);
    const cantidadCategory = products.filter((product) => product.category === p);
    console.log(`${cantidadCategory.length}`);

});
//5
let valorId = 5;
if ( valorId <= products.length){
    const productId = products.find((p) => p.id === valorId);
    console.log(`${productId.name}`);
} else{
    console.log(`No existe el producto ${valorId}`);
}

valorId = 999;
if ( valorId <= products.length){
    const productId = products.find((p) => p.id === valorId);
    console.log(`${productId.name}`);
} else{
    console.log(`No existe el producto ${valorId}`);
}
