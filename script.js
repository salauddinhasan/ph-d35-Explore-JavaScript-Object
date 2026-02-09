const products = [
    {id: 1, name: 'mobile phone', price: 12000},
    {id: 2, name: 'lenovo laptop', price: 42000},
    {id: 3, name: 'Asus laptop', price: 12000},
    {id: 4, name: 'macbook air', price: 12000},
    {id: 5, name: 'dell laptop', price: 12000},
    {id: 6, name: 'walton phone', price: 12000},
    {id: 7, name: 'xaomi zen phone One', price: 12000},
    {id: 8, name: 'Phone nokia', price: 12000},
];

// function matchedProducts (products, search) {
//     for(const product of products) {
//         console.log(product)
//     }
// }

// const result = matchedProducts(products, 'phone');
// console.log(result);


// professional way

function matchedProducts(products, search) {
    return products.filter(product =>
        product.name.toLowerCase().includes(search.toLowerCase())
    );
}


const result = matchedProducts(products, 'phone');
console.log(result);
