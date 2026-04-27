import "./Product.css"
import Price from "./Price"
function Product({ title, idx }) {
    let oldPrice = ["12,000", "14,000","16,000","18,000"]
    let newPrice = ["8,000", "11,000", "13,000", "15,000"]
    let description = [["8,000 DpI","5 programable buttons" ],
    ["intuitive surface","designed for Ipad pro"], ["designed for Ipad pro","intuitive surface"], ["wireless","optical orientation"]]
    return (

        <div className="Product" >
            <h4>{title}</h4>
            <p>{description[idx][0]}</p>
            <p>{description[idx][1]}</p>
            <Price oldPrice={oldPrice[idx]} newPrice={newPrice[idx]} />

        </div>

    )

}
export default Product