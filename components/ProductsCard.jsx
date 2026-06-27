import React from 'react'


const ProductsCard = ({
title,
pic,
price,
category,
rating,
ratingCount,
key,
}) => {
  return (
    <>
  
     <div key={key} className='col-xxl-1  col-xl-3 col-md-6  col-lg-4 col-sm-12 mb-3 mt-4'>

      <div className="card shadow">
  <img src={pic} className="card-img-top" height={300} width={300} alt="..."/>
  <div className="card-body">
    <h5 className="card-title">{title.length>20?title.slice(0,20)+"...":title}</h5>
    <p class="card-text">{category}</p>
<p className="card-text">&#8377;{price}</p>
<p className="card-text">{"⭐".repeat(Math.round(rating))}<sub>{rating}</sub></p>
<p className="card-text">Reviews:{ratingCount}</p>



  </div>
</div>
    </div>

    </>
  )
}

export default ProductsCard