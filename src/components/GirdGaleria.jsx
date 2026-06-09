import React from 'react'

export const GirdGaleria = ({ categoria }) => {

    // Consultar la api mandandole la categoriaº

    //const { data, isLoading, error } = useFetch(url)

    // llamar ua un hooke que haga la consulta y develva la respuesta


    //REspuesta de la api
    const data = [
        {
            id: 1,
            url: 'url de la foto',
            titulo: 'Tituli foto 1'
        },
        {
            id: 2,
            url: 'url de la foto',
            titulo: 'Tituli foto 2'
        },
        {
            id: 3,
            url: 'url de la foto',
            titulo: 'Tituli foto 3'
        },
        {
            id: 4,
            url: 'url de la foto',
            titulo: 'Tituli foto 4'
        },
    ]
    return (
        <>
            <h2>{categoria}</h2>

            <div className='grid'>

                {
                    data.map((foto) => (
                        <article>

                            <h3>{foto.titulo}</h3>

                        </article>
                    ))
                }

            </div >
        </>

    )
}
