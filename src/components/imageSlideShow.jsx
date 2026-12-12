import { useState } from "react"

export default function ImageSlideShow(props){
    const [activeImage , setActiveImage] = useState(0)
    const images = props.images || []

    return(
        <div className="w-full flex gap-3">

            {/* Thumbnails */}
            <div className="flex flex-col gap-3">
                {
                    images.map(
                        (item , index)=>{
                            return(
                                <img className={"w-[70px] h-[85px] object-cover cursor-pointer rounded-lg border-2 " + (index == activeImage ? "border-accent" : "border-transparent")}
                                onClick={
                                    ()=>{
                                        setActiveImage(index)
                                    }
                                }
                                src={item} key={index}/>
                            )
                        }
                    )
                }
            </div>

            {/* Main image */}
            <div className="flex-1 bg-peach rounded-2xl overflow-hidden">
                <img className="w-full aspect-[4/5] object-cover" src={images[activeImage]}/>
            </div>
        </div>
    )
}