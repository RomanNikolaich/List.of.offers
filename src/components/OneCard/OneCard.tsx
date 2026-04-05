import './OneCard.css'
import type { OneItem } from '../interface'

function OneCard( { items }: OneItem) {
    let stock: string;
    let code: string;
    if (items.quantity <= 10) {
        stock = "low"
    } else if (items.quantity <= 20) {
        stock = "medium"
    } else { stock = "high" }

    if (items.title.length >= 50) {
        items.title = items.title.slice(0, 49) + '...'
    }

    if (items.currency_code === 'USD') {
       code = '$'
    } else if (items.currency_code === 'EUR') {
        code = '€'
    } else if (items.currency_code === 'GBP') {
        code = '£'
    } else {
       code = 'CAD'
    }

    return (
        <div className="product-card" data-listing-id={items.listing_id}>
            <img src={items.MainImage.url_570xN} alt="Butterfly Cotton Fabric" className="product-image"/>
            <div className="product-info">
                <h3 className="product-title">{items.title}</h3>
                <div className="price-container">
                    <div className="product-price">{code}{items.price}</div>
                    {/*<a className="product-link" href={items.url}>watch</a>*/}
                    <span className={`stock-badge stock-${stock}`}>{items.quantity} left</span>
                </div>
            </div>
        </div>
    )
}

export default OneCard;
