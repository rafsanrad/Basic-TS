//utility types
type Product = {
  id: number;
  price: string;
  name: string;
  stock: number;
  color?: string;
};
type ProductSummery = Pick<Product,'id'|'name'|'price'>
type ProductWithoutStock=Omit<Product,'stock'|'color'>
type ProductWithColor=Required<Product>

const product:ProductWithColor={
    id:22,
    name:'mouse',
    price:'200',
    stock:20,
    color:'white'
}
 type OptionalProduct=Partial<Product>
 type ProductReadOnly=Readonly<Product>

 const emptyObj:Record<string,unknown>={}
 const product1={
    id:23,
    name:'keyboard',
    price:'120'
 }