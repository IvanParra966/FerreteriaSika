import { products, category } from "./products.mjs"
//1
const productNames = products.map ((product) => product.name )
productNames.forEach((names) => {
  console.log(`${names}`);
});
//2
export function productsInStock(list){
    const productsStock = list.filter((product) => product.stock != 0);
console.log(`
        -> Tengo ${productsStock.length} con stock
        -> Estos son lo productos que tienen stock:
        `);
productsStock.forEach((p) => {
    console.log(`
        -----
        ${p.name}
        -----
    `);
});
}
//3
export function featuredProducts(list) {
    const productsFeatured = list.filter((product) => product.featured === true);
    productsFeatured.forEach((p) => {
        console.log(`
            -----
            ${p.name}
            -----
        `);
    });
}

//4
export function productsByCategory(list, category) {
    category.forEach((p) => {
        console.log(`${p}`);
        const cantidadCategory = list.filter((product) => product.category === p);
        console.log(`${cantidadCategory.length}`);
    });
}

//5
export function getProduct(list, id){
    if ( id <= list.length){
        const productId = products.find((p) => p.id === id);
        console.log(`${productId.name}`);
    } else{
        console.log(`No existe el producto ${id}`);
    }
}
//6
export function searchByName(list, text){
    console.log(`los resultado son:`);
    list.forEach((item) => {
        if(item.name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").includes(text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")) === true){
            console.log(`${item.name}`);
        }
    });
}

productsInStock (products);
featuredProducts (products);
productsByCategory(products, category);
getProduct(products, 5);
getProduct(products, 999);
searchByName(products, "Lijá");