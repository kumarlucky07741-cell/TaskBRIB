import React from 'react'

const Navbaar = ({search,setSearch}) => {
  return (
    <>
    <nav className="navbar bg-body-tertiary ">
  <div className="container-fluid">
    <a className="navbar-brand">Assignment</a>
    <form className="d-flex" role="search">
      <input className="form-control me-2" type="search" value={search} onChange={(e)=>setSearch(e.target.value)} placeholder="Search" aria-label="Search"/>
    </form>
  </div>
</nav>
    </>
  )
}

export default Navbaar