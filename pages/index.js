import React from 'react'
import ProductsCard from '../components/ProductsCard'
import Navbaar from '@/components/Navbaar'
import Spinner from '@/components/Spinner'
import { useState ,useEffect} from 'react'

const Home = ({products}) => {
 console.log("products",products)
 const[search,setSearch]=useState("");
 const [loading,setLoading]=useState(true);
 const filteredProducts=products.filter((item)=>item.title.toLowerCase().includes(search.toLowerCase()))
 useEffect(()=>{
  setLoading(true)
  const timer =setTimeout(()=>{
    setLoading(false)
  },500)
  return()=>clearTimeout(timer)
 },[])

 if(loading){
  return(
  <>
    <Navbaar/>
    <Spinner/>
    </>
  )
 }
  return (
    <>
    <Navbaar
    search={search}
    setSearch={setSearch}
    />

 <div className="container-fluid">
<h4 className="bg-secondary text-center p-2 text-dark">Latest Product</h4>
<div className='row'>  
{
    filteredProducts?.map((item)=>
       (<ProductsCard 
        key={item.id}
        title={item.title}
        pic={item.image}
        price={item.price}
        category={item.category}
        rating={item.rating.rate}
        ratingCount={item.rating.count}
        />
        ))}
        </div> </div>
    </>
  )
}

export async function getServerSideProps() {
        const products= await (await fetch ('https://fakestoreapi.com/products')).json()
        console.log("api fetch succesfully")
   return {
    props:{products}
  }
}
export default Home