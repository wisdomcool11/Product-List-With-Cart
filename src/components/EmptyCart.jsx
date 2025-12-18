
import { useState, useRef, useEffect } from "react";
import CartConfirmed from "./CartConfirmed";
import IllustrateEmptyCart from "/assets/images/illustration-empty-cart.svg";
import DecrementQuantityIcon from "/assets/images/icon-remove-item.svg"
import CarbonNeutralIcon from "/assets/images/icon-carbon-neutral.svg"
import OrderConfirmed from "/assets/images/icon-order-confirmed.svg";
import VanillaBeanCrèmeBrûlée from "/assets/images/image-creme-brulee-desktop.jpg";
import VanillaPannaCotta from "/assets/images/image-panna-cotta-desktop.jpg";
import ClassicTiramisu from "/assets/images/image-tiramisu-desktop.jpg";


function EmptyCart(props){

    const {cardData, totalItemCount, removeItem, handleComfirmItem, isConfirm, handleOrderComfirmItem, isMinimized, setIsMinimized } = props;
  
    const activeCartItems = cardData.filter(item => item.quantity > 0)
    const isEmpty = activeCartItems.length === 0;
    
    // Ref handling outside react
    const confirmationRef = useRef(null)


    useEffect(()=>{
        if(isConfirm || isMinimized) return;// check if the model is visible

        const handleClickOutside = (event) =>{
            // If click is outside the white box, minimize it
            if (confirmationRef.current && !confirmationRef.current.contains(event.target)) {
                setIsMinimized(true);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);

        return ()=>{
            document.removeEventListener("mousedown", handleClickOutside);
        }
    },[isConfirm, isMinimized, setIsMinimized])

    const orderTotal = cardData.reduce((acc, item) => acc + (item.quantity * item.price), 0).toFixed(2);

    const showConfirmationModel = ()=>{
        if(!isEmpty){
            handleComfirmItem();
        }
    }

    return (
        <>
            <div className="sticky top-4 bg-white w-full 
                md:w-[400px] h-fit p-4 py-15 rounded-sm mb-2 ">
                
                <h2 className="text-[var(--red)] text-md  md:text-lg font-bold">
                    Your Cart ({totalItemCount})
                </h2>

                {isEmpty ? (
                    <div className="flex flex-col items-center justify-center h-[100px] text-center text-gray-500">
                        {<img src={IllustrateEmptyCart} alt="empty cart" className="mx-auto my-4 w-[70px] " />}
                        <p className="mt-4">Your cart is empty.</p>
                        <p className="text-sm">Add some delicious desserts!</p>
                    </div>
                ) : (
                    <div>
                        <div className="border-t-1 border-b-1 max-h-[313px] overflow-scroll ">

                            {activeCartItems.map(item => (
                                <div 
                                    key={item.id} 
                                    className="px-4 flex justify-between items-center py-2 border-b 
                                    border-rose-100 last:border-b-0">

                                    <div>
                                        <p className="font-semibold text-rose-900">{item.name}</p>
                                        <p className="text-sm text-gray-600">
                                        <span className="font-bold text-rose-500 mr-2">{item.quantity}x</span>
                                        @ ${item.price.toFixed(2)}
                                        <span className="ml-2 font-bold text-rose-900">${(item.quantity * item.price).toFixed(2)}</span>
                                        </p>
                                    </div>

                                    {/* remove item */}
                                    <button type="button" className="border-1 border-[var(--rose300)] 
                                    w-5 h-5 p-1 rounded-full hover:bg-[var(--red)] 
                                    transition-all hover:border-none cursor-pointer
                                    duration-300 ease-in-out active:translate-y-2 active:shadow-b-lg "
                                    id={item.id}
                                    onClick={() => removeItem(item.id)}
                                    >
                                        <img src={DecrementQuantityIcon} alt="remove item icon" className="
                                            bg-center bg-no-repeat bg-cover bg-transparent 
                                        "/>
                                    </button>
                                    
                                </div>
                            ))}

                        </div>

                        <div className="mt-4 pt-4 border-t border-rose-200 flex justify-between font-bold text-lg text-rose-900">
                            <span>Order Total</span>
                            <span className="text-black text-xl">
                                { orderTotal } 
                            </span>
                        </div>

                        <div className="w-full bg-[var(--rose100)] rounded-lg
                        flex justify-center items-center gap-2 h-[60px] p-3 text-xs
                        ">
                            <img src={CarbonNeutralIcon} alt="carbon-neutral icon" />
                            <p>This is a carbon-neutral delivery</p>
                        </div>
                        
                        <button className="w-full mt-6 py-3 bg-red-600 text-white font-bold r
                        ounded-full hover:bg-red-700 transition-colors shadow-xl cursor-pointer
                        duration-300 ease-in-out active:translate-y-2 active:shadow-b-lg "
                        onClick={showConfirmationModel}
                        >
                            Confirm Order
                        </button>
                    </div>
                )}
            </div>

                    {/* Confirm order container */}
            {/* Confirm Order Container */}
            {isConfirm && (
                /* The outer div changes class based on isMinimized */
                <div className={isMinimized 
                    ? "fixed bottom-4 right-4 z-50 transition-all duration-500" // Minimized position
                    : "fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 transition-all duration-300" // Full Modal position
                }>
                    <div 
                        ref={confirmationRef}
                        /* Click to restore if minimized */
                        onClick={() => isMinimized && setIsMinimized(false)}
                        className={`bg-white rounded-lg flex flex-col shadow-2xl transition-all duration-500 ease-in-out 
                            ${isMinimized 
                                ? "w-[250px] p-3 cursor-pointer scale-90 hover:scale-100" // Minimized styling
                                : "w-full max-w-sm md:w-[400px] h-auto p-6 scale-100 opacity-100" // Full styling
                            }`}
                    >
                        <div className="flex items-center gap-3">
                            <img src={OrderConfirmed} alt="icon" className={isMinimized ? "w-[25px]" : "w-[40px]"}/>
                            {isMinimized && <span className="font-bold text-sm">Order Confirmed</span>}
                        </div>

                        {/* Hide body details if minimized to keep it small */}
                        {!isMinimized && (
                            <>
                                <div>
                                    <h2 className="text-2xl md:text-3xl font-bold"> Order Confirmed </h2>
                                    <p className="text-[var(--rose300)] text-xs md:text-sm"> We hope you enjoy your food </p>
                                </div>

                                <div className="w-full bg-[var(--rose100)] rounded-lg p-2 mt-4">
                                    <div className="overflow-scroll min-h-[90px] max-h-[300px]">
                                        {activeCartItems.map(item => ( 
                                            <div key={item.id} className="cartItem border-b border-rose-200 flex gap-2 last:border-b-0 py-2">
                                                <div className="w-[50px] h-[45px] overflow-hidden rounded-md">
                                                    <img src={item.image.desktop} alt={item.name} className="w-full h-full object-cover" />
                                                </div>
                                                <div className="w-full flex justify-between items-center">
                                                    <div>
                                                        <h3 className="text-sm font-bold">{item.name}</h3>
                                                        <p className='text-xs flex gap-2'>
                                                            <span className="text-[var(--red)] font-bold">{item.quantity}x</span> 
                                                            <span className="text-[var(--rose300)]">@${item.price.toFixed(2)}</span>
                                                        </p>
                                                    </div>
                                                    <span className="text-sm font-bold"> ${item.price.toFixed(2)}</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="flex justify-between items-center py-4 px-3" >
                                        <p className="text-[var(--rose900)] text-sm">Order Total</p>
                                        <p className="text-xl font-bold text-[var(--rose900)]">${orderTotal}</p>
                                    </div>
                                </div>

                                <button
                                    className="w-full bg-[var(--rose300)] text-[var(--rose900)] text-sm font-medium px-6 py-2 rounded-full mt-5 hover:bg-[var(--red)] hover:text-white transition-all cursor-pointer"
                                    onClick={handleOrderComfirmItem}
                                >
                                    Start New Order
                                </button>
                            </>
                        )}
                    </div>
                </div>
            )}    
        </>
    )
}

//  < CartConfirmed  />

export default EmptyCart;
