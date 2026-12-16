import React, { useContext, useEffect, useState } from 'react';
import './Collection.css';
import { ShopContext } from '../context/ShopContext';
import { assets } from '../assets/assets';
import Title from '../components/Title';
import ProductItem from '../components/ProductItem';

const Collection = () => {
  const { products } = useContext(ShopContext);

  const [showFilter, setShowFilter] = useState(false);
  const [filterProducts, setFilterProducts] = useState([]);

  //state setup for categories
  const [category, setCategory] = useState([]);
  const [subCategory, setSubCategory] = useState([]);

  // do a chatgpt on this to break this down
  const toggleCategory = (e) => {
    if (category.includes(e.target.value)) {
      setCategory(prev => prev.filter(item => item !== e.target.value))
    } else {
      setCategory(prev => [...prev, e.target.value])
    }
  }

  const toggleSubCategory = (e) => {
    if (subCategory.includes(e.target.value)) {
      setSubCategory(prev => prev.filter(item => item !== e.target.value))
    } else {
      setSubCategory(prev => [...prev, e.target.value])
    }
  }

  useEffect(() => {
    setFilterProducts(products);
  }, []);

  useEffect(()=> {
    // console.log(category)
    console.log(subCategory)
  }, [subCategory]) //[category]

  return (
    <div className="collection-container">

      {/* Filter Options */}
      <div className="filter-sidebar">
        <p
          onClick={() => setShowFilter(!showFilter)}
          className="filter-title"
        >
          FILTERS

          <img
            className={`dropdown-icon ${showFilter ? 'rotate' : ''}`}
            src={assets.dropdown_icon}
            alt=""
          />
        </p>

        {/* Category Filter */}
        <div className={`filter-box ${showFilter ? '' : 'hide-mobile'}`}>
          <p className="filter-heading">CATEGORIES</p>

          <div className="filter-options">
            <label>
              <input type="checkbox" value={"Men"} onChange={toggleCategory} />
              Men
            </label>

            <label>
              <input type="checkbox" value={"Women"} onChange={toggleCategory} />
              Women
            </label>

            <label>
              <input type="checkbox" value={"Kids"} onChange={toggleCategory} />
              Kids
            </label>
          </div>
        </div>

        {/* Type Filter */}
        <div className={`filter-box ${showFilter ? '' : 'hide-mobile'}`}>
          <p className="filter-heading">TYPE</p>

          <div className="filter-options">
            <label>
              <input type="checkbox" value={"Topwear"} onChange={toggleSubCategory} />
              Topwear
            </label>

            <label>
              <input type="checkbox" value={"Bottomwear"} onChange={toggleSubCategory} />
              Bottomwear
            </label>

            <label>
              <input type="checkbox" value={"Winterwear"} onChange={toggleSubCategory} />
              Winterwear
            </label>
          </div>
        </div>
      </div>

      {/* Right Side */}
      <div className="products-section">

        <div className="collection-header">
          <Title text1={'ALL'} text2={'COLLECTIONS'} />

          <select className="sort-dropdown">
            <option value="relavent">Sort by: Relevant</option>
            <option value="low-high">Sort by: Low to High</option>
            <option value="high-low">Sort by: High to Low</option>
          </select>
        </div>

        {/* Products */}
        <div className="products-grid">
          {filterProducts.map((item, index) => (
            <ProductItem
              key={index}
              id={item._id}
              name={item.name}
              price={item.price}
              image={item.image}
            />
          ))}
        </div>

      </div>
    </div>
  );
};

export default Collection;