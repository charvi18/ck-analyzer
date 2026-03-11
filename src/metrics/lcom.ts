import { ClassDeclaration } from "ts-morph"

export function calculateLCOM(cls: ClassDeclaration){

    const methods = cls.getMethods()

    const properties = cls.getProperties()

    let shared = 0

    methods.forEach(method => {

        const text = method.getText()

        properties.forEach(prop => {

            if(text.includes(prop.getName())){

                shared++

            }

        })

    })

    if(shared === 0){
        return "High"
    }

    return "Low"
}