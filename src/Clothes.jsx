import React from "react";
import './Clothes.css';


const Clothes = ({MyItems}) => {
    return (
            <div className="container">
                {
                    MyItems.map((ele,index) => (
                        <div className="card">
                            <div className="image">
                                <img src={ele.image}/>
                            </div>
                            <div className="info">
                                <div className="cost">{ele.price}</div>
                                <div className="brand">{ele.brand}</div>
                            </div>
                            <div className="wishlistButton">
                                <button>Add to wishlist</button>
                            </div>
                        </div>
                    ))
                }
            </div>
    );
}

export default Clothes;