'use client'

import { error } from 'console'
import useSWR from 'swr'
import CategoryProductComponent, { CategoryInterface } from './CategoryProductComponent'

const fetcher = (arg:string) => fetch(arg)
.then((data) => data.json()) // json to json objet
.then(data => data) // return data as json object
.catch(error => error)

export default function CategoryProductListComponent() {
    // useSWR to fetch data from api 
    // endpoint api, promise
    const {data,error,isLoading} = useSWR(`${process.env.NEXT_PUBLIC_DUMMY_API_URL}/products/categories`,fetcher)

    // state of promise
    // pending=isLoading, resolve=data, rejected=error

    // handle error and loading
    if(error) return <div>Failed to load</div>
    if(isLoading) return <div>Loading...</div>
    
    return (

        <section className='container grid grid-cols-1 md:grid-cols-2 lg:grid-cols3 gap-5 p-4'>
            {
                data.map(
                    ({slug,name,url}: CategoryInterface) => (
                        <CategoryProductComponent
                        key={slug}
                        slug={slug}
                        name={name}
                        url={url}/>
                    )
                )
            }
        </section>

    )
}
