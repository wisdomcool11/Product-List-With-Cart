

import { useState,useRef,useMemo,useCallback} from "react";
// import MainBody from "./MainBody";
import EmptyCart from "./EmptyCart";
import DataJson from "/data.json"
import Card from "./Card";

function Main(){
    
    const [cardData, setCardData] = useState(()=>
        DataJson.map(item => ({
            ...item,
            quantity: 0//adding quantity to the data
        }))
    )
    const [isConfirm, setConfirm] = useState(false)
    const [isMinimized, setIsMinimized] = useState(false);      


    function removeItem (id){
        console.log("remove Item successfully!");

        setCardData(prevRemoveItem =>{
            return prevRemoveItem.map(item =>
                item.id === id ? {...item, quantity: 0} : item
            )
        })
    }

    // 2. Calculate total item count using useMemo for efficiency
    const totalItemCount = useMemo(()=>{
        return cardData.reduce((total, item)=> total + item.quantity, 0);
    }, [cardData])

    // to update item's quantity
    const updateCartQuantity = useCallback((id,change)=>{
        setCardData(prevData =>{
            return prevData.map(item => {
                if(item.id === id){
                    //calculate the new quantity, btw 0 and 10
                    const newQuantity= Math.max(0, Math.min(10, item.quantity + change))

                    if(newQuantity !== item.quantity){
                        console.log(`Updated Card: ${item.name}, New Quantity: ${newQuantity}`);
                    }

                    //return then new obj with updated quantity
                    return {...item, quantity: newQuantity}
                }
                
                // Always return the original item if it's not the one being updated
                return item;
            })
        })
    },[])

    const cardDataElement = cardData
    .filter(item => item && item.id)
    .map(item =>(
        
        <Card 
            key={item.id}  
            id={item.id}
            {...item}
            quantity={item.quantity}//pass the managed quantity
            updateCartQuantity={updateCartQuantity}//pass the updated functions
        />
    ))

    function handleComfirmItem (){
        console.log("Confirm card display!");
        setConfirm(prevConfirm => !prevConfirm)
        setIsMinimized(false)
    }

    console.log(isConfirm);
    
    // reset everything for new order
    function handleOrderComfirmItem (){
        setCardData(prevCard => prevCard.map(item => ({...item, quantity: 0})));
        setConfirm(false);
        setIsMinimized(false)
    }

    return (
        <>
            <main >

                <section 
                    className="w-full flex flex-col 
                    md:flex-row gap-5 relative" >

                    <div className="w-full ">
                        <h1 className="text-2xl font-bold">
                            Desserts
                        </h1>

                        {/* Dessert items */}
                        <div className="w-full flex flex-col md:grid grid-cols-3 gap-1 mt-4">
                            {cardDataElement}
                        </div>
                    </div>

                    <EmptyCart 
                        cardData={cardData}
                        totalItemCount={totalItemCount}
                        removeItem={removeItem}
                        handleComfirmItem={handleComfirmItem}
                        isConfirm={isConfirm}
                        handleOrderComfirmItem={handleOrderComfirmItem} // Added this
                        isMinimized={isMinimized} // Pass this
                        setIsMinimized={setIsMinimized} // Pass this setter
                    />
                    
                </section>
                
                <div className="attribution">
                    Challenge by <a href="https://www.frontendmentor.io?ref=challenge">Frontend Mentor</a>. 
                    Coded by <a href="#">Wizdom Aghabie</a>.
                </div>
            </main>
        </>
    )
}


export default Main;