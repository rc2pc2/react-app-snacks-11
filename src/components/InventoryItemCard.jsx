const InventoryItemCard = (props) => {
    const { id, title, image } = props;

    return (
        <article className="col">
            <div className="card h-100 border-0 shadow overflow-hidden">
                <div className="ratio ratio-4x3">
                    <img src={image ? image : 'https://placehold.co/600x400/png'} className="card-img-top object-fit-cover" alt={title} />
                </div>

                <div className="card-body d-flex flex-column">
                    <div className="d-flex justify-content-between align-items-start mb-2">
                        <h5 className="card-title fw-bold text-primary mb-0">
                            {title}
                        </h5>
                        <span className="badge bg-light text-secondary border">ID: {id} </span>
                    </div>

                    <p className="card-text text-secondary small flex-grow-1">
                        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nam, voluptates adipisci magnam fuga, numquam officia aperiam cupiditate perferendis excepturi ullam dicta sapiente saepe vitae culpa velit vero, inventore quia consequatur!
                    </p>

                    <div className="mt-3">
                        <a href="#" className="btn btn-primary w-100 fw-semibold shadow-sm">
                            <i className="bi bi-eye-fill me-2"></i>
                            Dettagli
                        </a>
                    </div>
                </div>
            </div>
        </article >
    )
};

export default InventoryItemCard;