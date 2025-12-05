import LeftArrow from "./LeftArrow"
import LeftText from "./LeftText"

const LeftContent = () => {
    return (
        <div className="h-full w-1/4 p-10 flex flex-col justify-between">
            <LeftText/>
            <LeftArrow/>
        </div>
    )
}

export default LeftContent
