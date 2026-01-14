import './ShopSection.css'

const shopItems = [
  {
    id: '1',
    name: 'Otto Knows T-Shirt',
    price: '€35',
    image: '',
    description: 'Classic black t-shirt with Otto Knows logo'
  },
  {
    id: '2',
    name: 'Tour Hoodie',
    price: '€75',
    image: '',
    description: 'Premium hoodie for the tour'
  },
  {
    id: '3',
    name: 'Vinyl Collection',
    price: '€25',
    image: '',
    description: 'Limited edition vinyl records'
  },
  {
    id: '4',
    name: 'Poster Set',
    price: '€20',
    image: '',
    description: 'Set of 3 exclusive posters'
  },
  {
    id: '5',
    name: 'Cap',
    price: '€30',
    image: '',
    description: 'Signature Otto Knows cap'
  }
]

function ShopSection({ isEventsFolded }) {
  return (
    <section id="shop-section" className={`shop-section ${isEventsFolded ? 'events-folded' : ''}`}>
      <div className="shop-container">
        <div className="shop-title-wrapper">
          <h2 className="shop-title">Shop</h2>
        </div>
        <div className="shop-grid">
          {shopItems.map((item) => (
            <div key={item.id} className="shop-card">
              <div className={`shop-card-image ${!item.image ? 'placeholder' : ''}`}>
                {item.image ? (
                  <img 
                    src={item.image} 
                    alt={item.name}
                    onError={(e) => {
                      e.target.style.display = 'none'
                      e.target.parentElement.classList.add('placeholder')
                    }}
                  />
                ) : null}
              </div>
              <div className="shop-card-info">
                <h3 className="shop-card-title">{item.name}</h3>
                <p className="shop-card-description">{item.description}</p>
                <p className="shop-card-price">{item.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ShopSection
