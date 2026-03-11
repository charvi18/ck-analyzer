export function calculateNOC(cls:any, allClasses:any[]){

    let count = 0

    allClasses.forEach(c => {

        const parent = c.getBaseClass()

        if(parent && parent.getName() === cls.getName()){

            count++

        }

    })

    return count
}