async function getProducts(){
    let res = await fetch('https://dummyjson.com/products')
    // console.log(res);
    let data = await res.json()
    // console.log(data);
    const {products}=data;
    let str = ''
    products.forEach((product) => {
        str+= `
        <div class="product">
            <img src="${product.thumbnail}">
            <h2> ${product.title} </h2>
            <p> ${product.description} </p>
            <h3> $${product.price} </h3>
           
        </div>
        `
    });
    document.getElementById("products").innerHTML=str;
}
async function getProductImages() {
    let res1 = await fetch('https://dummyjson.com/products/search?q=phone');
    let data = await res1.json()
    const {products} = data;
    let str1 = ''
    products.forEach((product) => {
        str1+=`
         <div class="product-img">
            <img src="${product.thumbnail}">
        </div>
        `
    });
    document.getElementById("product-images").innerHTML=str1;
}

getProducts();
getProductImages();