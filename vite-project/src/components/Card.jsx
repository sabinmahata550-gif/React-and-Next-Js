import React from 'react'

const Card = (props) => {
    return (
                <div className='cards'>
            <div className='card' style={{overflow:"hidden"}} >
                <img src="https://images.presentationgo.com/2025/04/software-developer-coding-laptop.jpg" alt="" width={333} />
                <h1>{props.title}</h1>
                <p>{props.description}</p>
            </div>
            </div>
    )
}

export default Card
