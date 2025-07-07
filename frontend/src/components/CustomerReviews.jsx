import React from "react";
import { FaStar } from "react-icons/fa";

export default function CustomerReviews({reviewData}) {
    const stars = [1, 2, 3, 4, 5]
    const date = new Date(reviewData.reviewDate)
    const dateParts = date.toDateString().split(' ')
    return(
        <>
            <div>
                <div>
                    <h1 className="text-sm font-semibold">{reviewData.reviewName}</h1>
                </div>
                
                <div className="flex">
                            {stars.map(id => 
                                <FaStar id={id} fontSize={'1.4rem'} 
                                    color={`${id <= reviewData.rating ? '#FFEA00' : '#CBCBCB'}`}            
                                />     
                            )}
                        </div>
                <h2 className="text-slate-500 text-xs font-bold mb-3">
                    {`Reviewed on ${dateParts[1] + ' ' + dateParts[2] + ' ' + dateParts[3]}`}
                </h2>
                
                
                <p className="text-sm">{reviewData.reviewDescription}</p>
            </div>
        </>
    )
}