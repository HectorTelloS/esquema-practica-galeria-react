import React from 'react'

export const Form = ({ onNuevaCategoria }) => {

    const handleSumit = ({ target }) => {
        const categoria = target.categoria.value.trim()


        onNuevaCategoria(categoria)

    }
    return (

        <section>
            <form action="" onSubmit={handleSumit}>
                <input type="text" placeholder='Buscar' name='categoria' id='categoria' />
                <input type="submit" value='Buscar' />
            </form>
        </section>
    )
}
