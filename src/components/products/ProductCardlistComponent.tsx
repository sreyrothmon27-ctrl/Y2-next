'use client' //mark server component to client component 

import { use } from "react";

// import { ProductCardComponent } from "./ProductCardComponent";
import { ProductResponeType } from "@/lib/products/product-type";
import Link from "next/link";
import { ProductCardComponent } from "./ProductCardComponent";
//import { ProductCardComponent } from "./ProductCardComponent";

export default function ProductCardListComponent({
  product
}: {
  product: Promise<ProductResponeType[]>
}) {
  // it will get ready to response data from api
  const products = use(product);

  return (
    <section className="container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 p-8 mx-auto">
      {
        products.map(({id, title, images, description, price }) => (
          <Link href={`product/${id}`} key={id}>
            <ProductCardComponent
              // key={id}
              images={images}
              title={title}
              description={description}
              price={price} category={""} />
           </Link>
        )
        )
      }
    </section>
  )
}