import { ClassDeclaration, SyntaxKind } from "ts-morph"

export function calculateRFC(cls: ClassDeclaration){

    const methods = cls.getMethods()

    let count = methods.length

    methods.forEach((method) => {

        const calls = method.getDescendantsOfKind(SyntaxKind.CallExpression)

        count += calls.length

    })

    return count
}