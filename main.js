import {products} from "./data/products.js";
import {isExpired} from "./utils/date.js";
//products.forEach((p)=>console.log(p));
//products.forEach((p)=>console.log(p.name));
/*const expired=products.filter(p=>isExpired(p.expiryDate));
console.log("Produits expirées:", expired);*/
/*const total= products.reduce(
    (somme,p)=>somme+p.price *p.quantity,0
);
console.log("Valeur totale du stock:",total,"MAD");*/
const delay=(ms)=>new Promise(res=>setTimeout(res, ms));
const addProduct=async (FileList, newP)=>{
    await delay(300);
    const id= Math.max(...FileList.map(p=>p.id)) + 1;
    return [...FileList,{id, ...newP}];
};
const newList= await addProduct(products,{
    name:"Savon",
    category:"Hygiène",
    price:5,
    quantity:10,
    expiryDate:"2026-01-01",
    tags:["hygiène"]
});
console.log("Après ajout:", newList.length,"produits");