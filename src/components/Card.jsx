
import React from "react";  

import WaffleBerries from "/assets/images/image-waffle-desktop.jpg"
import IncrementQuantityIcon from "/assets/images/icon-increment-quantity.svg"
import DecrementQuantityIcon from "/assets/images/icon-decrement-quantity.svg"
import AddCartIcon from "/assets/images/icon-add-to-cart.svg"

function Card(props){

    const {quantity, updateCartQuantity,id } = props;

    
    // Use quantity to determine the visibility of the control buttons
    const isButtonActive = quantity > 0;
    
    // function switchCartBtn (id){
    //     // setIsButton ( prevButton => !prevButton)
    //     // props.getCardInfo(id)
    // }

    // function handleClick(e){    
    //     const target = e.target;

    //     if(target.classList.contains('increaseItem')){
            
    //         // count = count + displayFirstCountFun;
    //         setCount(prevCount => {
    //             const newCount = Math.min(prevCount +1,10); 
    //             props.getTotalItemCount(newCount)
    //             return newCount;
    //         });

    //     }else if(target.classList.contains('decreaseItem')){

    //         setCount(prevCount => {
    //             const newCount = Math.max(prevCount -1,0)
    //             props.getTotalItemCount(newCount)
    //             return newCount;
    //         })
    //     }

    // }

    function handleAddorDecrease(change){
        updateCartQuantity(id, change);
    }

    const handleIncreaseClick= ()=>{
        if(quantity >= 10){
            console.log(`Maximum item limit (10) reached for ${name}`);
            return;
        }
        handleAddorDecrease(1);
    }

    const handleDecreaseClick =()=>{
        if(quantity<= 1){
            handleAddorDecrease(-1);
        }else{
            handleAddorDecrease(-1);
        }
    }
    
    return (
        <>
            <div className="card w-full md:w-[90%] py-6 px-10 md:p-4 rounded-sm flex flex-col justify-center items-center">

                <div className="w-[90%]  rounded-lg overflow-hidden"> 
                    {/* <img src={WaffleBerries} alt="waffle with berries" className="bg-center bg-no-repeat bg-cover" /> */}
                    <img 
                        src= {props.image?.desktop || WaffleBerries} 
                        alt={props.name || ""} 
                        className="bg-center bg-no-repeat bg-cover " 
                        onError={(e) => { e.target.onerror = null; e.target.src ={image}}}
                    />
                </div>

                <div className="flex">
                    {!isButtonActive && (<button 
                        onClick={()=> handleAddorDecrease(1)}//Add 1 on first click 
                        className="cartBtn bg-[var(--rose50)] border-1 hover:border-none sborder-[var(--rose500)] 
                        text-[var(--rose900)] text-sm font-medium px-2 md:px-6 py-2 rounded-full 
                        -mt-5 hover:bg-[var(--red)] hover:text-white transition-all 
                        duration-300 ease-in-out active:translate-y-2 cursor-pointer
                        w-[160px]
                    " >
                        <img 
                            src= {AddCartIcon} 
                            alt="Add to Cart" 
                            className="inline-block mr-1 w-[18px]" 
                        />
                        Add to Cart
                    </button>)
                    }
                    
                   { isButtonActive && (
                        <div className="activeCartBtn w-[8.75rem] flex justify-between items-center
                            text-[var(--rose900)] text-sm font-medium px-6 py-2 rounded-full 
                            -mt-5 bg-[var(--red)] hover:text-white transition-all 
                            duration-300 ease-in-out active:translate-y-2 
                        ">
                            <button onClick={handleIncreaseClick} className="cartBtnIcon increaseItem">
                                    <img src={IncrementQuantityIcon} alt="increment icon" />
                            </button>

                            <span className="countNumber text-[var(--rose900)]">
                                {quantity}
                            </span>

                            <button onClick={handleDecreaseClick} className="cartBtnIcon decreaseItem">
                                <img src={DecrementQuantityIcon} alt="decrement icon" />
                            </button>
                            
                        </div>)
                   } 

                </div>

                <div className="w-full mt-2 ">
                    <span className="text-xs md:text-base text-gray-500">{props.category}</span>
                    <h3 className="text-base md:text-lg font-medium text-[var(--rose900)]">{props.name}</h3>
                    <p className="text-sm md:text-base text-[var(--red)] font-medium ">${props.price.toFixed(2)}</p>
                </div>
            </div>
        </>
    )
}


export default Card;



// i don't know why, but i set the code to be when the first click is made to add to item, then a div pop up 
// with two button, where the user can increase the already added or decrease it. but after the first click 
// to pop up the div so the button can show, when the secondary button pops up, when clicked it does 
// count like it should , now am having problem on how to get the total item user want, the item, 
// and the calculated amount for the increase or decrease of each card item. here is my code " import React from "react";