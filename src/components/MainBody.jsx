
import React from "react";
import Card from "./Card";
// import DataJson from "/data.json"
// import dataJs from "/dataJs.js"


function MainBody(props){

    // const [cardData, setCardData] = React.useState(dataJs)
    
    const cardDataElement = props.cardData.map(item =>{
        return <Card 
            key = {item.id}  
            id = {item.id}
            {...item}
            totalItemCount={props.totalItemCount}
            getTotalItemCount={props.getTotalItemCount}
            getCardInfo={props.getCardInfo}
        />
    })

    
    return (
        <>
            <div className="w-full ">
                <h1 className="text-2xl font-bold">
                    Desserts
                </h1>

                {/* Dessert items */}
                <div className="w-full flex flex-col md:grid grid-cols-3 gap-1  mt-4">
                    {cardDataElement}
                </div>
            </div>
        </>
    )
}


export default MainBody;