import InventoryItemCard from './InventoryItemCard'

const InventoryFeed = (props) => {
    const { items, title } = props;

    console.log(items);

    return (
        <section className='inventory-feed container py-5'>
            <h1 className='p-3 text-center mb-3'>
                {title || "Non ci sono elementi disponibili"}
            </h1>
            <div className="row row-cols-1 row-cols-md-3 g-4">
                {/* % Qui dovro' inserire le singole card per ogni elemento ricevuto nell'array inventario in arrivo con le props dal parent */}
                {
                    items.map((singleItem) => (
                        <InventoryItemCard
                            id={singleItem.id}
                            title={singleItem.name}
                            image={singleItem.image}
                            key={singleItem.id}
                        />
                    ))
                }

            </div>
        </section>
    )
};

export default InventoryFeed;