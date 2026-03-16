

const Detail =(props)=> {
    const{id , title , price ,images, description , category} = props.data;
    return (
        <div className="container mt-5">
            <div className="card p-4">
                <div className="row">
                    <div className="col-md-6 text-center">
                        <img src={images} className="img-fluid rounded" alt={title} />
                        
                    </div>
                    <div className="col-md-6">
                        <h3 className="mb-3"> {title} </h3>
                        <p> 
                            <span className="badge bg-secondary">
                                {category?.name}
                            </span>
                        </p>
                        <h2 className="text-primary"> INR {price} </h2>
                        <p> {description} </p>
                        <button className="btn btn-primary mt-3">
                            Add to cart
                        </button>
                    </div>
                </div>
                </div>
            </div>
        

  



    )
}
export default Detail;