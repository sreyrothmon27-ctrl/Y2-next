// import { ProductDetailComponent } from "@/components/products/detail/ProductDetailComponent";
import { ProductDetailComponent } from "@/components/products/Detail/ProductDetailComponent";
import CategoryProductListComponent from "@/components/swr/CategoryProductListComponent";
import { Suspense } from "react";

export default async function ProductDetailPage(
{
  params
}:{
  params: Promise<{id: number}>
}){
  
  const {id} = await params;

  const getSingleProduct = fetch(`${process.env.DUMMY_API_URL}/product/${id}`)
  .then(data => data.json())
  .then(product => 
  {
    console.log(`Single data: `, product)
    return product;
  }
  )
  .catch(error => error)

  return (
    <Suspense fallback={<h1>Loading...</h1>}>
      <ProductDetailComponent product={getSingleProduct}/>

      
     <h1 className="text-2xl">Products Categories</h1>
      <CategoryProductListComponent/>

    </Suspense>
  )
}