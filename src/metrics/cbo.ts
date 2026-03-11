import { ClassDeclaration } from "ts-morph";

export function calculateCBO(cls: ClassDeclaration) {

    const properties = cls.getProperties();

    const dependencies = new Set<string>();

    properties.forEach((p) => {

        const type = p.getType().getText();

        dependencies.add(type);

    });

    return dependencies.size;
}