import { useState } from 'react'
import { GirdGaleria } from './GirdGaleria'
import { Form } from './Form'

export const Galeria = () => {

    const [categorias, setCategorias] = useState(['perros', 'burros'])


    // const arrayBusquedas = ['perros', 'burros']



    const onNuevaCategoria = (categoria) => {



        /* 
     recoger lo que devuelve el formulario
     sanearlo 


     comprobar que no exista

     
     añadir a array
 
 */
        setCategorias(
            ...categorias,
            categoria
        )


    }




    return (
        <>
            <h1>XXXXXX</h1>

            <Form onNuevaCategoria={onNuevaCategoria} />


            {
                categorias?.map((categoria) => (

                    <GirdGaleria categoria={categoria} />

                )

                )
            }

        </>)

}
