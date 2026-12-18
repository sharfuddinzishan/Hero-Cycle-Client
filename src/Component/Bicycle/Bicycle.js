import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { smallImage } from '../../api';

const Bicycle = (props) => {
    const {
        _id: cycleID,
        model,
        overview,
        picture,
        price,
        frameSize,
        weight,
        category, } = props.cycle || {}
    const [imgLoaded, setImgLoaded] = useState(false);


    return (
        <div className="col">
            <div className="card h-100">
                {/* Small blur image first, then full image fill up slowly */}
                <div style={{ height: '200px', backgroundImage: `url(${smallImage(picture, 50)})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundColor: '#e9ecef' }}>
                    <img src={smallImage(picture, 600)} className="card-img-top" alt="Not Available" loading="lazy" decoding="async" onLoad={() => setImgLoaded(true)} style={{ height: '200px', width: '100%', objectFit: 'cover', opacity: imgLoaded ? 1 : 0, transition: 'opacity 0.5s' }} />
                </div>
                <div className="card-body">
                    <h5 className="card-title text-center">{model}</h5>
                    <p className="card-text">{overview.slice(0, 60) + '....'}</p>
                    <p className="fw-bold fs-5">Price: <span className="text-info">{price}</span></p>
                </div>
                <ul className="list-group list-group-flush list-group-numbered">
                    <li className="list-group-item ps-3 py-0"><small>Frame Size: {frameSize}</small></li>
                    <li className="list-group-item ps-3 py-0"><small>Net Weight(g): {weight}</small></li>
                    <li className="list-group-item ps-3 py-0"><small>Category: {category}</small></li>
                </ul>
                <div className="card-footer text-center">
                    <Link to={`/bicycles/${cycleID}`}><button className="btn btn-sm btn-primary">Details</button></Link>
                    <Link to={`/ordernow/${cycleID}`}><button className="btn btn-sm btn-primary ms-2 bx bx-tada">Order Now</button></Link>
                </div>
            </div>
        </div>
    );
};

export default Bicycle;