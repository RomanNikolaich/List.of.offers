import './Listing.css';
import OneCard from '../OneCard/OneCard';

import type { Item, ManyItems } from '../interface';

function Listing({items}: ManyItems) {
    
    return (
        <div className='items-view'>
            {items.map((item: Item) => (
                <OneCard items={item}/>
            ))}
        </div>
    )
};

export default Listing;
