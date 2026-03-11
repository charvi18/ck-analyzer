export function calculateDIT(cls: any) {

    let depth = 0

    let parent = cls.getBaseClass()

    while(parent){

        depth++

        parent = parent.getBaseClass()

    }

    return depth
}