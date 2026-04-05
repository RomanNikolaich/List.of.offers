import data from './etsy.json';
import Listing from './components/Listing/Listing';
import type { Item } from './components/interface'

import './App.css'

function App() {
  
  const validData = data.filter(item => item.url && item.MainImage?.url_570xN) as Item[];

  let items: Item[] = validData.map(d => ({
    listing_id: d.listing_id,
    url: d.url,
    MainImage: { url_570xN: d.MainImage?.url_570xN },
    title: d.title,
    currency_code: d.currency_code,
    price: d.price,
    quantity: d.quantity
  }));

  return (
    <>
      <Listing items={items} />
    </>
  )
}

export default App
